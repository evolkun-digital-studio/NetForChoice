import { GoogleGenAI, type Interactions } from "@google/genai";
import type { Message } from "./shared";
import { digest, type ChatStore } from "./store.server";

export const provider = "gemini";
export const defaultModel = "gemini-3.5-flash-lite";
export type Thoughts = Interactions.ThoughtStep[];

// Store only opaque continuation steps, never chat text. The digest binds them
// to the exact user/model pair and visitor, including on a public cache hit.
async function stateKey(visitor: string, question: string, answer: string) {
  return "steps:" + (await digest(JSON.stringify([visitor, question, answer])));
}
export async function remember(
  store: ChatStore,
  visitor: string,
  question: string,
  answer: string,
  steps: Thoughts,
) {
  if (!steps.length) return;
  const key = await stateKey(visitor, question, answer.trim());
  await store.write(key, JSON.stringify(steps)).catch(() => {});
}

export async function inputSteps(
  messages: Message[],
  context: unknown,
  store: ChatStore,
  visitor: string,
) {
  const recent = messages.slice(-5);
  const input: Interactions.Step[] = [];
  for (const [index, message] of recent.entries()) {
    if (message.role === "assistant") {
      const key = await stateKey(visitor, recent[index - 1]!.content, message.content);
      const stored = await store.read(key).catch(() => null);
      if (stored) {
        const steps: Thoughts = JSON.parse(stored);
        input.push(...steps);
      }
      input.push({ type: "model_output", content: [{ type: "text", text: message.content }] });
    } else {
      const content: Interactions.TextContent[] = [];
      if (index === recent.length - 1)
        content.push({ type: "text", text: "CONTEXT\n" + JSON.stringify(context) });
      content.push({ type: "text", text: message.content });
      input.push({ type: "user_input", content });
    }
  }
  return input;
}

const notices = {
  auth: "Xeno isn’t connected right now. Please use Talk to an Expert.",
  quota: "Xeno has reached its request limit. Try again later or use Talk to an Expert.",
  safety: "I can’t answer that request. Try rephrasing it or use Talk to an Expert.",
  empty: "I didn’t receive an answer. Please try again or use Talk to an Expert.",
  cutoff: "The answer was cut short. Try a narrower question or use Talk to an Expert.",
  temporary: "Xeno is temporarily unavailable. Try again shortly or use Talk to an Expert.",
  other: "I couldn’t finish that answer. Please try again or use Talk to an Expert.",
};
type Reason = keyof typeof notices;
class StreamFailure extends Error {
  constructor(readonly reason: Reason) {
    super(reason);
  }
}
function classify(error: unknown): Reason {
  if (error instanceof StreamFailure) return error.reason;
  const { status, code, name, message } =
    (error as { status?: number; code?: string; name?: string; message?: string }) ?? {};
  const info = [code, name, message].join(" ");
  if (status === 429 || /RESOURCE_EXHAUSTED|RATE_LIMIT|QUOTA|\b429\b/i.test(info)) return "quota";
  if (/SAFETY|BLOCKED|PROHIBITED_CONTENT|RECITATION|CONTENT_FILTER/i.test(info)) return "safety";
  if (
    status === 401 ||
    status === 403 ||
    /API_KEY_INVALID|API KEY NOT VALID|UNAUTHENTICATED|PERMISSION_DENIED/i.test(info)
  )
    return "auth";
  if (/MAX[_ ](?:OUTPUT[_ ])?TOKENS|TOKEN_LIMIT/i.test(info)) return "cutoff";
  if (
    [408, 500, 502, 503, 504].includes(status ?? 0) ||
    /^(INTERNAL|UNAVAILABLE|DEADLINE_EXCEEDED|500|502|503|504)$/.test(code ?? "") ||
    name === "APIConnectionError" ||
    name === "APIConnectionTimeoutError"
  )
    return "temporary";
  return "other";
}

export function record(source: string, usage?: Interactions.Usage) {
  console.info("xeno", {
    source,
    input_tokens: usage?.total_input_tokens ?? null,
    output_tokens: usage?.total_output_tokens ?? null,
    thinking_tokens: usage?.total_thought_tokens ?? null,
  });
}
export const zero = { total_input_tokens: 0, total_output_tokens: 0, total_thought_tokens: 0 };

type Options = {
  model: string;
  instructions: string;
  input: Interactions.Step[];
  signal: AbortSignal;
  emit: (delta: string) => void;
};
export async function generate({ model, instructions, input, signal, emit }: Options) {
  const apiKey = process.env["GEMINI_API_KEY"]?.trim();
  if (!apiKey) {
    record("unconfigured", zero);
    emit(notices.auth);
    throw new StreamFailure("auth");
  }
  const ai = new GoogleGenAI({ apiKey, vertexai: false });
  let text = "";
  for (let attempt = 0; attempt < 2; attempt++) {
    signal.throwIfAborted();
    let usage: Interactions.Usage | undefined;
    try {
      const stream = await ai.interactions.create(
        {
          model,
          system_instruction: instructions,
          input,
          stream: true,
          store: false,
          automatic_continuation: false,
          generation_config: {
            thinking_level: "minimal",
            thinking_summaries: "none",
            max_output_tokens: 300,
          },
        },
        { signal, retries: { strategy: "none" } },
      );
      const thoughts = new Map<number, Interactions.ThoughtStep>();
      const outputs = new Set<number>();
      let completed = false;
      for await (const event of stream) {
        signal.throwIfAborted();
        switch (event.event_type) {
          case "step.start":
            if (event.step.type === "thought") thoughts.set(event.index, { ...event.step });
            if (event.step.type === "model_output") {
              if (event.step.error) throw event.step.error;
              outputs.add(event.index);
            }
            break;
          case "step.delta": {
            const { delta, index } = event;
            usage = event.metadata?.total_usage ?? usage;
            if (delta.type === "thought_signature" && delta.signature) {
              const thought = thoughts.get(index) ?? { type: "thought" };
              thought.signature = delta.signature;
              thoughts.set(index, thought);
            }
            if (outputs.has(index) && delta.type === "text" && delta.text) {
              text += delta.text;
              emit(delta.text);
            }
            break;
          }
          case "step.stop":
            usage = event.usage ?? usage;
            break;
          case "error":
            throw event.error ?? new StreamFailure("other");
          case "interaction.completed": {
            const { status, steps } = event.interaction;
            usage = event.interaction.usage ?? usage;
            for (const step of steps ?? [])
              if (step.type === "model_output" && step.error) throw step.error;
            if (
              status === "incomplete" ||
              status === "requires_continuation" ||
              status === "budget_exceeded"
            )
              throw new StreamFailure("cutoff");
            if (status !== "completed") throw new StreamFailure("other");
            const full = steps?.filter((s) => s.type === "thought");
            if (full?.length) {
              thoughts.clear();
              full.forEach((step, i) => thoughts.set(i, step));
            }
            completed = true;
            break;
          }
        }
      }
      signal.throwIfAborted();
      if (!completed) throw new StreamFailure("temporary");
      if (!text.trim()) throw new StreamFailure("empty");
      return { text, thoughts: [...thoughts.values()] };
    } catch (error) {
      signal.throwIfAborted();
      const reason = classify(error);
      if (!attempt && !text && reason === "temporary") continue;
      emit((text ? "\n\n" : "") + notices[reason]);
      throw new StreamFailure(reason);
    } finally {
      record(provider, usage);
    }
  }
  throw new StreamFailure("other");
}

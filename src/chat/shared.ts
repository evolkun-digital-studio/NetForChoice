export const contact = "https://www.netforchoice.com/contact.php";
export const suggestions = [
  "Which data center is near me?",
  "Help me move to the cloud",
  "I need GPU servers",
  "Talk to sales",
];
export type Message = { role: "user" | "assistant"; content: string };
export type PageLink = { title: string; url: string };
export type Frame = { delta: string } | { done: true; link?: PageLink } | { error: true };

// Apply the same rule to live replies, cache hits and restored chat history.
export function allowsServiceLink(answer: string) {
  return !/\b(?:contact (?:us|page|our team)|talk to an expert|not sure|unsure|don['’]t know|can only (?:help|answer)|outside (?:my|the) scope)\b|\/contact(?:[./?#]|\b)/i.test(
    answer,
  );
}

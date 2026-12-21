"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useInView } from "framer-motion";
import { ArrowRight, ChevronRight, Pause, Play } from "lucide-react";
import { BRAND } from "@/lib/brand";
/* Stand-in photos until the generated 3:4 cloud hosting images are added.
   To swap: save them in src/assets and point these three imports at the new files. */
import cardA from "@/assets/gpu-innovation.jpg?url"; // A: cloud server dashboard (front)
import cardB from "@/assets/hero-datacenter.jpg?url"; // B: cloud infrastructure illustration
import cardC from "@/assets/gpu-hero.jpg?url"; // C: data center close-up

/* Card A starts in front; B and C start behind it. Width/height only reserve the
   aspect ratio — object-fit: cover crops each image to the card. */
const CARDS = [
  { id: "a", src: cardA, width: 900, height: 1200 },
  { id: "b", src: cardB, width: 900, height: 1200 },
  { id: "c", src: cardC, width: 900, height: 1200 },
] as const;

const PROMPT = "Deploy a 16-core server in Noida with DDoS protection and 99.99% uptime.";
const ROTATE_MS = 3000;
const TYPE_MS = 40;
const HOLD_MS = 1500;
const CLEAR_MS = 400;
const CARD_COUNT = CARDS.length;
/* Offset from the active card → resting slot. The card leaving the front moves left;
   the left card crosses behind to the right; the right card comes forward. */
const POSITIONS = ["center", "right", "left"] as const;

/** Client-only reduced-motion flag; starts false so server and first client render match. */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

function useTypewriter(text: string, running: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!running) return;
    const delay = count === 0 ? CLEAR_MS : count < text.length ? TYPE_MS : HOLD_MS;
    const id = window.setTimeout(() => setCount(count < text.length ? count + 1 : 0), delay);
    return () => window.clearTimeout(id);
  }, [count, running, text.length]);
  return text.slice(0, count);
}

function CardStack() {
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState(0);
  const running = !reduced && !paused;
  const typed = useTypewriter(PROMPT, running);
  const prompt = reduced ? PROMPT : typed;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % CARD_COUNT), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [running]);

  const position = (index: number) => POSITIONS[(index - active + CARD_COUNT) % CARD_COUNT];

  return (
    <div className="why-visual notranslate" translate="no">
      <div className="why-stage" aria-hidden="true">
        {CARDS.map((card, index) => (
          <div key={card.id} className="why-card" data-pos={position(index)}>
            <img src={card.src} alt="" width={card.width} height={card.height} loading="lazy" />
          </div>
        ))}
      </div>

      <div className="why-prompt" aria-hidden="true">
        <p className="why-prompt__text">
          <span>{prompt}</span>
          {running && <span className="why-prompt__caret" />}
        </p>
        <span className="why-prompt__send">
          <ChevronRight size={20} strokeWidth={2} />
        </span>
      </div>

      {!reduced && (
        <button
          type="button"
          className="why-toggle"
          aria-label={paused ? "Play card animation" : "Pause card animation"}
          aria-pressed={paused}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? (
            <Play size={14} strokeWidth={1.75} aria-hidden />
          ) : (
            <Pause size={14} strokeWidth={1.75} aria-hidden />
          )}
        </button>
      )}
    </div>
  );
}

export function About() {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { once: true, margin: "0px 0px -15% 0px" });
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  });

  return (
    <MotionConfig reducedMotion="user">
      <section ref={section} id="about" className="why-section" aria-labelledby="about-title">
        <div className="why-section__inner">
          <motion.div className="why-section__visual" {...enter(0.12)}>
            <CardStack />
          </motion.div>
          <motion.div className="why-section__content" {...enter(0)}>
            <h2 id="about-title" className="why-section__title">
              One platform for modern enterprise infrastructure
            </h2>
            <p className="why-section__description">
              Compute, power, security and network on one platform, run by a team that has operated
              critical facilities for over a decade.
            </p>
            <a href="#colocation" className="why-section__link">
              <span>Explore the {BRAND.name} platform</span>
              <ArrowRight size={20} strokeWidth={1.5} aria-hidden />
            </a>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}

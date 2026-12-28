import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiCode } from "react-icons/fi";
import IconTile from "./IconTile.jsx";
import AnimatedCounter from "./AnimatedCounter.jsx";

// Seconds each stat stays selected before the orbit moves to the next one.
const STEP_MS = 3200;

/**
 * Hub-and-spoke "orbit": a glowing tile in the centre, one icon per stat on a
 * ring around it, a beam to the selected icon, and a card underneath that
 * shows only the selected stat. It moves on by itself every few seconds;
 * clicking (or tabbing to) an icon selects it and restarts the timer.
 *
 * `items`: [{ key, short, value, suffix, label, blurb, icon, color }]
 */
export default function StatOrbit({ items }) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0); // restarts the timer after a click

  useEffect(() => {
    if (reduceMotion || paused) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % items.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, paused, tick, reduceMotion, items.length]);

  const select = (i) => {
    setActive(i);
    setTick((n) => n + 1);
  };

  // Icons sit on a ring, the first one at the top-left, going clockwise.
  const R = 38; // % of the box
  const pos = items.map((_, i) => {
    const angle = (-135 + (360 / items.length) * i) * (Math.PI / 180);
    return { x: 50 + R * Math.cos(angle), y: 50 + R * Math.sin(angle) };
  });
  const current = items[active];

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* The orbit */}
      <div className="relative mx-auto aspect-square w-full max-w-[21rem] sm:max-w-[23rem]">
        {/* Rings and spokes */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="50" cy="50" r={R} fill="none" stroke="rgb(var(--color-border))" strokeWidth="0.35" />
          <circle cx="50" cy="50" r={R * 0.55} fill="none" stroke="rgb(var(--color-border))" strokeWidth="0.25" strokeDasharray="1 1.6" />
          {pos.map((p, i) => (
            <line key={i} x1="50" y1="50" x2={p.x} y2={p.y} stroke="rgb(var(--color-border))" strokeWidth="0.3" />
          ))}
          {/* Beam to the selected icon */}
          <motion.line
            x1="50"
            y1="50"
            animate={{ x2: pos[active].x, y2: pos[active].y }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
            stroke="rgb(var(--color-accent))"
            strokeWidth="0.9"
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 0 1.5px rgb(var(--color-accent)))" }}
          />
        </svg>

        {/* Soft glow that follows the selection */}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute h-24 w-24 rounded-full blur-2xl"
          style={{ background: "rgb(var(--color-accent) / 0.35)", x: "-50%", y: "-50%" }}
          animate={{ left: `${pos[active].x}%`, top: `${pos[active].y}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
        />

        {/* Centre tile. The outer div centres it; the inner one only sways, so
            the animation's transform never fights the centring. */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
          <motion.div
            className="relative"
            animate={reduceMotion ? undefined : { rotate: [0, 3, 0, -3, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="absolute inset-0 -z-10 scale-125 rounded-3xl blur-xl" style={{ background: "rgb(var(--color-accent) / 0.45)" }} />
            <IconTile icon={FiCode} color="accent" size="xl" className="!h-20 !w-20 !rounded-[1.6rem] sm:!h-24 sm:!w-24" />
          </motion.div>
        </div>

        {/* Stat icons */}
        {items.map((item, i) => {
          const on = i === active;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => select(i)}
              aria-pressed={on}
              aria-label={`${item.value}${item.suffix} ${item.label}`}
              className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 focus:outline-none"
              style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%` }}
            >
              <motion.span
                animate={{ scale: on ? 1.12 : 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className={`rounded-[20px] p-1 transition-colors duration-300 group-focus-visible:ring-2 group-focus-visible:ring-accent ${
                  on ? "bg-surface shadow-card-hover ring-1 ring-accent/50" : "bg-surface/70 ring-1 ring-line"
                }`}
              >
                <IconTile icon={item.icon} color={item.color} size="lg" />
              </motion.span>
              <span className={`whitespace-nowrap text-[11px] font-semibold transition-colors sm:text-xs ${on ? "text-ink" : "text-ink-faint"}`}>
                {item.short}
              </span>
            </button>
          );
        })}
      </div>

      {/* Details of the selected stat */}
      <div className="card-premium relative mt-6 overflow-hidden rounded-3xl p-6 sm:p-7" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-start gap-5"
          >
            <IconTile icon={current.icon} color={current.color} size="xl" />
            <div className="min-w-0">
              <div className="font-display text-4xl font-medium leading-none text-ink sm:text-5xl">
                <AnimatedCounter value={current.value} suffix={current.suffix} />
              </div>
              <p className="mt-2 text-[1rem] font-semibold text-ink sm:text-lg">{current.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">{current.blurb}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Progress dots */}
        <div className="mt-5 flex gap-1.5" aria-hidden="true">
          {items.map((item, i) => (
            <span key={item.key} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-accent" : "w-1.5 bg-line"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

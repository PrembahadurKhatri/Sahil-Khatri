import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import IconTile from "./IconTile.jsx";
import AnimatedCounter from "./AnimatedCounter.jsx";
import { profile } from "../data/content.js";

// How long each stat stays selected before the orbit moves to the next one.
const STEP_MS = 3200;

// IconTile colour names → real CSS colours (for glows, beams and the card tint).
const cssColor = (c) => (c === "accent" ? "rgb(var(--color-accent))" : c === "gold" ? "rgb(var(--color-gold))" : c);
const tint = (c, pct) => `color-mix(in srgb, ${cssColor(c)} ${pct}%, transparent)`;

/**
 * Hub-and-spoke "orbit": the PBK logo in the centre, one icon per stat on a
 * slowly turning ring, a glowing beam (with a light travelling along it) to the
 * selected icon in that icon's colour, and a card below — tinted in the same
 * colour — that shows only the selected stat. It moves on by itself every few
 * seconds; clicking an icon selects it; hovering pauses.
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

  // Icons on a ring, the first one at the top-left, going clockwise.
  const R = 38; // % of the box
  const pos = items.map((_, i) => {
    const angle = (-135 + (360 / items.length) * i) * (Math.PI / 180);
    return { x: 50 + R * Math.cos(angle), y: 50 + R * Math.sin(angle) };
  });
  const current = items[active];
  const color = cssColor(current.color);
  const spring = { type: "spring", stiffness: 120, damping: 18 };

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative mx-auto aspect-square w-full max-w-[21rem] sm:max-w-[23rem]">
        {/* Ambient glow behind the whole orbit, in the selected colour */}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[18%] rounded-full blur-3xl"
          animate={{ backgroundColor: tint(current.color, 22) }}
          transition={{ duration: 0.8 }}
        />

        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          {/* Outer ring and a slowly turning dashed ring */}
          <circle cx="50" cy="50" r={R} fill="none" stroke="rgb(var(--color-border))" strokeWidth="0.35" />
          <motion.circle
            cx="50"
            cy="50"
            r={R + 5}
            fill="none"
            stroke="rgb(var(--color-border))"
            strokeWidth="0.3"
            strokeDasharray="0.6 2.4"
            style={{ originX: "50px", originY: "50px" }}
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          />
          <circle cx="50" cy="50" r={R * 0.55} fill="none" stroke="rgb(var(--color-border))" strokeWidth="0.25" strokeDasharray="1 1.6" />
          {pos.map((p, i) => (
            <line key={i} x1="50" y1="50" x2={p.x} y2={p.y} stroke="rgb(var(--color-border))" strokeWidth="0.3" />
          ))}

          {/* Beam to the selected icon, in its colour */}
          <motion.line
            x1="50"
            y1="50"
            animate={{ x2: pos[active].x, y2: pos[active].y, stroke: color }}
            transition={spring}
            strokeWidth="1"
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 1.6px ${color})` }}
          />
          {/* A light that runs along the beam, again and again */}
          {!reduceMotion && (
            <motion.circle
              key={`spark-${active}`}
              r="1.3"
              fill="white"
              style={{ filter: `drop-shadow(0 0 2px ${color})` }}
              initial={{ cx: 50, cy: 50, opacity: 0 }}
              animate={{ cx: [50, pos[active].x], cy: [50, pos[active].y], opacity: [0, 1, 0] }}
              transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 0.4, ease: "easeInOut", delay: 0.4 }}
            />
          )}
        </svg>

        {/* Centre: the PBK logo on a glowing glass tile */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <motion.div
            className="relative"
            animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.span
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rounded-[2rem] blur-xl"
              animate={{ backgroundColor: tint(current.color, 45) }}
              transition={{ duration: 0.8 }}
            />
            <motion.div
              className="grid h-24 w-24 place-items-center rounded-[1.75rem] border bg-surface p-3 shadow-card-hover sm:h-28 sm:w-28"
              animate={{ borderColor: tint(current.color, 55) }}
              transition={{ duration: 0.8 }}
            >
              <img src={profile.logo} alt={profile.name} className="h-full w-full object-contain dark:brightness-[2.2] dark:saturate-[1.3]" />
            </motion.div>
          </motion.div>
        </div>

        {/* Stat icons */}
        {items.map((item, i) => {
          const on = i === active;
          const c = cssColor(item.color);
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
              <span className="relative">
                {/* Pulsing ring around the selected icon */}
                {on && !reduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute -inset-1.5 rounded-[22px] border-2"
                    style={{ borderColor: c }}
                    initial={{ opacity: 0.8, scale: 1 }}
                    animate={{ opacity: 0, scale: 1.35 }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
                <motion.span
                  animate={{ scale: on ? 1.15 : 1, boxShadow: on ? `0 0 0 2px ${c}, 0 12px 28px -8px ${c}` : "0 0 0 1px rgb(var(--color-border))" }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="block rounded-[20px] bg-surface p-1 group-focus-visible:ring-2 group-focus-visible:ring-accent"
                >
                  <IconTile icon={item.icon} color={item.color} size="lg" className={on ? "" : "opacity-85"} />
                </motion.span>
              </span>
              <span className={`whitespace-nowrap text-[11px] font-semibold transition-colors sm:text-xs ${on ? "text-ink" : "text-ink-faint"}`}>
                {item.short}
              </span>
            </button>
          );
        })}
      </div>

      {/* Details of the selected stat, tinted in its colour */}
      <motion.div
        className="relative mt-6 overflow-hidden rounded-3xl border p-6 shadow-card sm:p-7"
        animate={{
          borderColor: tint(current.color, 40),
          backgroundImage: `linear-gradient(135deg, ${tint(current.color, 22)}, ${tint(current.color, 6)} 60%, transparent)`,
        }}
        transition={{ duration: 0.6 }}
        aria-live="polite"
      >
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
              <div className="font-display text-4xl font-medium leading-none sm:text-5xl" style={{ color }}>
                <AnimatedCounter value={current.value} suffix={current.suffix} />
              </div>
              <p className="mt-2 text-[1rem] font-semibold text-ink sm:text-lg">{current.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">{current.blurb}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Progress: the active dot fills up over the step time */}
        <div className="mt-5 flex gap-1.5" aria-hidden="true">
          {items.map((item, i) => (
            <span
              key={item.key}
              className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-500 ${i === active ? "w-10" : "w-1.5"}`}
              style={{ background: i === active ? tint(item.color, 30) : "rgb(var(--color-border))" }}
            >
              {i === active && (
                <motion.span
                  key={`bar-${active}-${tick}`}
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{ background: cssColor(item.color) }}
                  initial={{ width: reduceMotion || paused ? "100%" : "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: reduceMotion || paused ? 0 : STEP_MS / 1000, ease: "linear" }}
                />
              )}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

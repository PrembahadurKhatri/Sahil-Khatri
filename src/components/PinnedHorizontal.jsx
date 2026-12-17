import { Children, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";

// How much vertical scrolling it takes per pixel of sideways movement.
const SCROLL_PER_PX = 1.6;

/**
 * A section whose cards sit side by side in one row. While the section is
 * pinned to the screen, scrolling down slides the row sideways; once the last
 * card is in view the page carries on to the next section.
 *
 * `cardClassName` sets each card's width (per breakpoint).
 */
export default function PinnedHorizontal({ id, heading, children, cardClassName, background = false }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(0);
  const cards = Children.toArray(children);
  const count = cards.length;

  useEffect(() => {
    const measure = () => {
      const t = trackRef.current;
      if (t) setDistance(Math.max(0, t.scrollWidth - t.clientWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) {
      ro.observe(trackRef.current);
      Array.from(trackRef.current.children).forEach((c) => ro.observe(c));
    }
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [count]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(count - 1, Math.round(v * (count - 1)))));

  return (
    <section
      id={id}
      ref={sectionRef}
      className="relative"
      style={{ height: `calc(100vh + ${Math.round(distance * SCROLL_PER_PX)}px)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden pb-4 pt-24 md:pb-6" style={{ justifyContent: "safe center" }}>
        {background && <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-surface/40" />}
        {/* Tighter heading than elsewhere, so heading + cards fit on one screen. */}
        <div className="container-x relative w-full [&>div]:!mb-5 md:[&>div]:!mb-7 [&_h2]:md:!text-[2.6rem]">{heading}</div>

        <div className="container-x relative w-full">
          <motion.div ref={trackRef} style={{ x }} className="flex items-stretch gap-5 will-change-transform md:gap-6">
            {cards.map((card, i) => (
              <div key={i} className={`flex shrink-0 [&>*]:w-full ${cardClassName}`}>
                {card}
              </div>
            ))}
          </motion.div>

          {distance > 0 && (
            <div className="mt-4 flex items-center justify-center gap-3 md:mt-5" aria-hidden="true">
              <span className="font-display text-sm tabular-nums text-ink-muted">
                {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
              <div className="flex gap-1.5">
                {cards.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-gold" : "w-1.5 bg-line"}`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

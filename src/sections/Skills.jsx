import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import IconTile from "../components/IconTile.jsx";
import { useSpotlight } from "../hooks/useSpotlight.js";
import { skillGroups } from "../data/content.js";

const CATEGORY_COLORS = ["accent", "#6366F1", "#0EA5E9", "gold"];

function SkillGroupCard({ group, delay, index, className = "" }) {
  const spotlight = useSpotlight();

  return (
    <Reveal
      ref={spotlight.ref}
      onMouseMove={spotlight.onMouseMove}
      delay={delay}
      whileHover={{ y: -6 }}
      className={`card-premium spotlight group relative overflow-hidden rounded-3xl p-5 sm:p-7 md:p-8 ${className}`}
    >
      <div className="flex items-center gap-4">
        <IconTile icon={group.icon} color={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} size="lg" />
        <div>
          <h3 className="font-display text-xl font-medium text-ink sm:text-2xl">{group.category}</h3>
          <span
            className="mt-1.5 block h-px w-10 origin-left bg-gold transition-all duration-500 group-hover:w-20"
            aria-hidden="true"
          />
        </div>
      </div>

      <p className="mb-6 mt-5 text-sm leading-relaxed text-ink-muted">{group.description}</p>

      <ul className="grid grid-cols-2 gap-2 sm:gap-3">
        {group.items.map((skill) => (
          <motion.li
            key={skill.name}
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="group/chip flex min-w-0 cursor-default items-center gap-2 rounded-2xl border border-line/70 bg-base/40 p-1.5 pr-2 text-[13px] font-medium sm:gap-3 sm:p-2 sm:pr-3 sm:text-sm text-ink transition-colors duration-300 hover:border-gold/40"
          >
            <span className="group">
              <IconTile icon={skill.icon} color={skill.color} size="sm" />
            </span>
            <span className="truncate">{skill.name}</span>
          </motion.li>
        ))}
      </ul>
    </Reveal>
  );
}

const heading = (
  <SectionHeading
    eyebrow="Skills"
    title="Tools I reach for"
    description="A working set of languages, frameworks, and infrastructure I use to take a product from idea to production."
  />
);

/**
 * The four groups sit side by side in one row. While the section is pinned,
 * scrolling down slides the row sideways one card at a time; after the last
 * card the page carries on to the next section.
 */
function HorizontalSkills() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(0);
  const count = skillGroups.length;

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current || !viewportRef.current) return;
      setDistance(Math.max(0, trackRef.current.scrollWidth - trackRef.current.clientWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    if (viewportRef.current) ro.observe(viewportRef.current);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(count - 1, Math.round(v * (count - 1)))));

  return (
    // One screen of scrolling per card after the first.
    <section id="skills" ref={sectionRef} className="relative" style={{ height: `${count * 100}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-20 md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-surface/40" />
        <div className="container-x relative w-full">{heading}</div>

        <div ref={viewportRef} className="container-x relative -mt-2 w-full md:-mt-4">
          <motion.div ref={trackRef} style={{ x }} className="flex gap-5 will-change-transform md:gap-6">
            {skillGroups.map((group, gi) => (
              <SkillGroupCard
                key={group.category}
                group={group}
                index={gi}
                delay={0}
                className="w-[84vw] shrink-0 sm:w-[66vw] lg:w-[calc((100%-1.5rem)/2)]"
              />
            ))}
          </motion.div>

          <div className="mt-6 flex items-center justify-center gap-3 md:mt-8" aria-hidden="true">
            <span className="font-display text-sm tabular-nums text-ink-muted">
              {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <div className="flex gap-1.5">
              {skillGroups.map((g, i) => (
                <span
                  key={g.category}
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-gold" : "w-1.5 bg-line"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Skills() {
  const reduceMotion = useReducedMotion();
  if (!reduceMotion) return <HorizontalSkills />;

  // Visitors who turn off motion get the plain two-column grid.
  return (
    <section id="skills" className="relative py-16 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-surface/40" />
      <div className="container-x relative">
        {heading}
        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {skillGroups.map((group, gi) => (
            <SkillGroupCard key={group.category} group={group} index={gi} delay={(gi % 2) * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}

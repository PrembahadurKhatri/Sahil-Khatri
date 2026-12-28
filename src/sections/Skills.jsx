import { motion, useReducedMotion } from "framer-motion";
import CardSlider from "../components/CardSlider.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import IconTile from "../components/IconTile.jsx";
import { useSpotlight } from "../hooks/useSpotlight.js";
import { skillGroups } from "../data/content.js";

const CATEGORY_COLORS = ["accent", "#6366F1", "#0EA5E9", "gold"];

// Theme presets resolve to the CSS variables; brand hexes pass straight through.
const cssColor = (c) => (c === "accent" || c === "gold" ? `rgb(var(--color-${c}))` : c);
const tint = (c, pct) => `color-mix(in srgb, ${cssColor(c)} ${pct}%, transparent)`;

function SkillGroupCard({ group, delay, index, className = "" }) {
  const spotlight = useSpotlight();
  const color = CATEGORY_COLORS[index % CATEGORY_COLORS.length];

  return (
    <Reveal
      ref={spotlight.ref}
      onMouseMove={spotlight.onMouseMove}
      delay={delay}
      whileHover={{ y: -6 }}
      className={`card-premium spotlight group relative overflow-hidden rounded-3xl p-5 sm:p-7 md:p-8 ${className}`}
      style={{ borderColor: tint(color, 35) }}
    >
      {/* Card wash in the category icon's own colour. */}
      <div
        aria-hidden="true"
        className="pointer-events-none !absolute inset-0"
        style={{ background: `linear-gradient(150deg, ${tint(color, 16)} 0%, ${tint(color, 6)} 55%, transparent 100%)` }}
      />
      <div className="flex items-center gap-4">
        <IconTile icon={group.icon} color={color} size="lg" />
        <div>
          <h3 className="font-display text-xl font-medium text-ink sm:text-2xl">{group.category}</h3>
          <span
            className="mt-1.5 block h-px w-10 origin-left transition-all duration-500 group-hover:w-20"
            style={{ background: cssColor(color) }}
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
            className="group/chip flex min-w-0 cursor-default items-center gap-2 rounded-2xl border p-1.5 pr-2 text-[13px] font-medium sm:gap-3 sm:p-2 sm:pr-3 sm:text-sm text-ink transition-colors duration-300"
            style={{ background: tint(skill.color, 12), borderColor: tint(skill.color, 30) }}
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

export default function Skills() {
  const reduceMotion = useReducedMotion();
  if (!reduceMotion) {
    return (
      <CardSlider id="skills" heading={heading} cardClassName="w-[84vw] sm:w-[66vw] md:w-[calc((var(--inner)-1.5rem)/2.25)]">
        {skillGroups.map((group, gi) => (
          <SkillGroupCard key={group.category} group={group} index={gi} delay={0} />
        ))}
      </CardSlider>
    );
  }

  // Visitors who turn off motion get the plain two-column grid.
  return (
    <section id="skills" className="relative py-16 md:py-32">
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

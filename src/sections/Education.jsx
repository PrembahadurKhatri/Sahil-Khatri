import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FaGraduationCap, FaUniversity } from "react-icons/fa";
import { FiCalendar, FiCheck } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading.jsx";
import IconTile from "../components/IconTile.jsx";
import PulseDot from "../components/PulseDot.jsx";
import ReadMore from "../components/ReadMore.jsx";
import { useSpotlight } from "../hooks/useSpotlight.js";
import { education } from "../data/content.js";

const isOngoing = (period) => /ongoing|present/i.test(period);
const TONES = [
  { icon: "accent", strip: "rgb(var(--color-accent))" },
  { icon: "gold", strip: "rgb(var(--color-gold))" },
];

function DegreeCard({ item, index, open, onToggle }) {
  const spotlight = useSpotlight();
  const ongoing = isOngoing(item.period);
  const tone = TONES[index % TONES.length];

  return (
    <motion.article
      ref={spotlight.ref}
      onMouseMove={spotlight.onMouseMove}
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="card-premium spotlight group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 pl-7 md:p-7 md:pl-8"
      style={{ borderColor: `color-mix(in srgb, ${tone.strip} 35%, transparent)` }}
    >
      {/* Solid backing on phones so a card sliding over another fully covers it */}
      <span aria-hidden="true" className="pointer-events-none !absolute inset-0 bg-base md:hidden" />
      {/* Card wash in the icon's own colour, like the skill cards */}
      <span
        aria-hidden="true"
        className="pointer-events-none !absolute inset-0"
        style={{ background: `linear-gradient(150deg, color-mix(in srgb, ${tone.strip} 16%, transparent) 0%, color-mix(in srgb, ${tone.strip} 6%, transparent) 55%, transparent 100%)` }}
      />
      {/* Coloured strip down the left edge and a soft glow in the corner */}
      <span aria-hidden="true" className="!absolute inset-y-6 left-0 w-1 rounded-r-full" style={{ background: tone.strip }} />
      <span
        aria-hidden="true"
        className="pointer-events-none !absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
        style={{ background: tone.strip }}
      />

      <div className="flex items-start justify-between gap-3">
        <IconTile icon={FaGraduationCap} color={tone.icon} size="lg" />
        {ongoing ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[11px] font-semibold text-accent">
            <PulseDot className="bg-accent" />
            In progress
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[11px] font-semibold text-gold">
            <FiCheck size={12} />
            Completed
          </span>
        )}
      </div>

      <span className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-line bg-base/50 px-3 py-1 text-xs font-semibold tracking-wide text-ink-muted">
        <FiCalendar size={12} />
        {item.period}
      </span>
      <h3 className="mt-3 font-display text-xl font-medium leading-snug text-ink transition-colors duration-300 group-hover:text-gold md:text-[1.35rem]">
        {item.degree}
      </h3>
      <p className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-accent">
        <FaUniversity size={13} />
        {item.institution}
      </p>
      <ReadMore className="mt-3" text={item.description} open={open} onToggle={onToggle} />
    </motion.article>
  );
}

export default function Education() {
  const journeyRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);
  const { scrollYProgress } = useScroll({ target: journeyRef, offset: ["start 85%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="education" className="relative py-16 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Education"
          title="Academic background"
          description="Where the fundamentals came from — science first, then computer science."
        />

        <div ref={journeyRef}>
          {/* Journey line: fills from left to right as you scroll; one glowing dot per degree */}
          <div aria-hidden="true" className="relative mb-8 hidden h-6 md:block">
            <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line" />
            <motion.span
              style={{ scaleX: fill }}
              className="absolute inset-x-0 top-1/2 h-[2px] origin-left -translate-y-1/2 bg-gradient-to-r from-accent via-gold to-accent"
            />
            <div className="absolute inset-0 grid grid-cols-2 gap-6">
              {education.map((item, i) => (
                <span key={item.degree} className="relative flex items-center">
                  <span
                    className="absolute left-8 h-3.5 w-3.5 rounded-full"
                    style={{
                      background: TONES[i % TONES.length].strip,
                      boxShadow: `0 0 0 5px rgb(var(--color-base)), 0 0 18px ${TONES[i % TONES.length].strip}`,
                    }}
                  />
                </span>
              ))}
            </div>
          </div>

          {/* Equal heights while closed; an opened card grows on its own */}
          <ol className={`grid gap-5 md:grid-cols-2 md:gap-6 ${openIndex === null ? "auto-rows-fr" : "items-start"}`}>
            {education.map((item, i) => (
              <li
                key={item.degree}
                // Phones: each card pins under the navbar and the next one slides up over it.
                className={openIndex === i ? "" : "max-md:sticky"}
                style={{ top: `${88 + i * 14}px` }}
              >
                <DegreeCard item={item} index={i} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? null : i)} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

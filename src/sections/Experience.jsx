import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FaBriefcase, FaRocket, FaLaptopCode } from "react-icons/fa";
import { FiArrowUpRight, FiCalendar, FiCheck, FiMapPin } from "react-icons/fi";
import PulseDot from "../components/PulseDot.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import IconTile from "../components/IconTile.jsx";
import ReadMore from "../components/ReadMore.jsx";
import { useSpotlight } from "../hooks/useSpotlight.js";
import { experience } from "../data/content.js";

const JOB_STYLES = [
  { icon: FaBriefcase, color: "gold", strip: "rgb(var(--color-gold))" },
  { icon: FaLaptopCode, color: "accent", strip: "rgb(var(--color-accent))" },
  { icon: FaRocket, color: "#8B5CF6", strip: "#8B5CF6" },
];

function JobCard({ job, index, open, onToggle }) {
  const spotlight = useSpotlight();
  const style = JOB_STYLES[index % JOB_STYLES.length];

  const highlights = job.highlights ? (
    <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
      {job.highlights.map((h) => (
        <li key={h} className="flex items-center gap-2 text-sm text-ink">
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
            <FiCheck size={12} />
          </span>
          {h}
        </li>
      ))}
    </ul>
  ) : null;

  return (
    <motion.article
      ref={spotlight.ref}
      onMouseMove={spotlight.onMouseMove}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="card-premium spotlight group relative flex h-full flex-col gap-5 overflow-hidden rounded-3xl p-5 pl-6 md:flex-row md:gap-7 md:p-7 md:pl-8"
      style={{ borderColor: `color-mix(in srgb, ${style.strip} 35%, transparent)` }}
    >
      {/* Solid backing on phones so a card sliding over another fully covers it */}
      <span aria-hidden="true" className="pointer-events-none !absolute inset-0 bg-base md:hidden" />
      {/* Card wash in the icon's own colour, like the skill cards */}
      <span
        aria-hidden="true"
        className="pointer-events-none !absolute inset-0"
        style={{ background: `linear-gradient(150deg, color-mix(in srgb, ${style.strip} 16%, transparent) 0%, color-mix(in srgb, ${style.strip} 6%, transparent) 55%, transparent 100%)` }}
      />
      {/* Coloured strip down the left edge and a soft glow in the corner */}
      <span aria-hidden="true" className="!absolute inset-y-6 left-0 w-1 rounded-r-full" style={{ background: style.strip }} />
      <span
        aria-hidden="true"
        className="pointer-events-none !absolute -right-20 -top-20 h-52 w-52 rounded-full opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
        style={{ background: style.strip }}
      />

      <div className="flex shrink-0 items-center gap-4 md:w-44 md:flex-col md:items-start">
        <IconTile icon={style.icon} color={style.color} size="lg" />
        <div className="flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-line bg-base/50 px-3 py-1 text-xs font-semibold tracking-wide text-ink-muted">
            <FiCalendar size={12} />
            {job.period}
          </span>
          {job.current && (
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[11px] font-semibold text-accent">
              <PulseDot className="bg-accent" />
              Current role
            </span>
          )}
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="font-display text-xl font-medium text-ink transition-colors duration-300 group-hover:text-gold md:text-2xl">{job.role}</h3>
          {job.companyUrl ? (
            <a
              href={job.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="group/link inline-flex items-center gap-1 text-sm font-semibold text-accent transition-colors hover:text-gold"
            >
              @ {job.company}
              <FiArrowUpRight size={14} className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
            </a>
          ) : (
            <span className="text-sm font-medium text-accent">@ {job.company}</span>
          )}
        </div>
        {job.location && (
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-ink-faint">
            <FiMapPin size={12} />
            {job.location}
          </p>
        )}

        <ReadMore className="mt-3 max-w-2xl" text={job.description} extra={highlights} open={open} onToggle={onToggle} />

        <ul className="mt-4 flex flex-wrap gap-2">
          {job.tags.map((tag) => (
            <li
              key={tag}
              className="cursor-default rounded-full border border-line bg-base/50 px-3 py-1 text-xs font-medium text-ink-muted transition-colors duration-200 hover:border-gold/60 hover:text-gold"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

const heading = (
  <SectionHeading
    eyebrow="Experience"
    title="Where I've worked"
    description="Roughly chronological, most recent first. The throughline is always shipping things that work."
  />
);

export default function Experience() {
  const listRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="relative py-16 md:py-32">
      <div className="container-x relative">
        {heading}

        <div ref={listRef} className="relative pl-8 md:pl-12">
          {/* Timeline rail: fills from top to bottom as you scroll */}
          <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-0 w-px bg-line md:left-[11px]" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: fill }}
            className="absolute bottom-0 left-[6px] top-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-gold via-accent to-gold md:left-[10px]"
          />

          {/* Equal heights while closed; an opened card grows on its own */}
          <ol className={`grid gap-5 md:gap-6 ${openIndex === null ? "auto-rows-fr" : ""}`}>
            {experience.map((job, i) => {
              const strip = JOB_STYLES[i % JOB_STYLES.length].strip;
              return (
                <li
                  key={job.role + job.period}
                  // Phones: each card pins under the navbar and the next one slides up over it.
                  className={`relative ${openIndex === i ? "" : "max-md:sticky"}`}
                  style={{ top: `${88 + i * 14}px` }}
                >
                  {/* Glowing dot on the rail */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 top-8 z-10 h-4 w-4 rounded-full md:-left-12 md:top-9 md:h-6 md:w-6"
                    style={{ background: strip, boxShadow: `0 0 0 5px rgb(var(--color-base)), 0 0 18px ${strip}` }}
                  >
                    {job.current && <span className="absolute inset-0 animate-ping rounded-full" style={{ background: strip, opacity: 0.5 }} />}
                  </span>
                  <JobCard job={job} index={i} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? null : i)} />
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

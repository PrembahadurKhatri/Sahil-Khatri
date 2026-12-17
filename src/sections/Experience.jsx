import { motion, useReducedMotion } from "framer-motion";
import PinnedHorizontal from "../components/PinnedHorizontal.jsx";
import { FaBriefcase, FaRocket, FaLaptopCode } from "react-icons/fa";
import { FiArrowUpRight, FiCheck, FiMapPin } from "react-icons/fi";
import PulseDot from "../components/PulseDot.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import IconTile from "../components/IconTile.jsx";
import { useSpotlight } from "../hooks/useSpotlight.js";
import { experience } from "../data/content.js";

const JOB_ICONS = [
  { icon: FaBriefcase, color: "gold" },
  { icon: FaLaptopCode, color: "accent" },
  { icon: FaRocket, color: "#8B5CF6" },
];

function JobCard({ job, index, stacked = false }) {
  const spotlight = useSpotlight();
  const meta = JOB_ICONS[index % JOB_ICONS.length];

  return (
    <Reveal
      ref={spotlight.ref}
      onMouseMove={spotlight.onMouseMove}
      delay={index * 0.06}
      whileHover={{ y: -4 }}
      className={`card-premium spotlight group grid gap-4 rounded-3xl p-5 ${stacked ? "md:p-6" : "md:grid-cols-[13rem,1fr] md:gap-10 md:p-8"}`}
    >
      <div className={`flex items-center gap-4 ${stacked ? "" : "md:flex-col md:items-start"}`}>
        <IconTile icon={meta.icon} color={meta.color} size="lg" />
        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">{job.period}</span>
          {job.current && (
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 text-[11px] font-semibold text-accent">
              <PulseDot className="bg-accent" />
              Current role
            </span>
          )}
        </div>
      </div>
      <div>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="font-display text-xl font-medium text-ink md:text-2xl">{job.role}</h3>
          {job.companyUrl ? (
            <a
              href={job.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="group/link inline-flex items-center gap-1 text-sm font-semibold text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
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
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted md:text-[1rem]">{job.description}</p>
        {job.highlights && (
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
        )}
        <ul className="mt-5 flex flex-wrap gap-2">
          {job.tags.map((tag) => (
            <motion.li
              key={tag}
              whileHover={{ y: -2 }}
              className="cursor-default rounded-full border border-line bg-base/50 px-3 py-1 text-xs font-medium text-ink-muted transition-colors duration-200 hover:border-gold/60 hover:text-gold"
            >
              {tag}
            </motion.li>
          ))}
        </ul>
      </div>
    </Reveal>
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
  const reduceMotion = useReducedMotion();
  if (!reduceMotion) {
    return (
      <PinnedHorizontal id="experience" heading={heading} background cardClassName="w-[84vw] sm:w-[66vw] lg:w-[calc((100%-1.5rem)/2)]">
        {experience.map((job, i) => (
          <JobCard key={job.role + job.period} job={job} index={i} stacked />
        ))}
      </PinnedHorizontal>
    );
  }

  return (
    <section id="experience" className="relative py-16 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-surface/40" />
      <div className="container-x relative">
        {heading}

        <div className="flex flex-col gap-5">
          {experience.map((job, i) => (
            <JobCard key={job.role + job.period} job={job} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

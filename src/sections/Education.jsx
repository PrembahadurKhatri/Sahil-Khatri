import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FaGraduationCap, FaUniversity } from "react-icons/fa";
import { FiCheck } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading.jsx";
import IconTile from "../components/IconTile.jsx";
import PulseDot from "../components/PulseDot.jsx";
import { useSpotlight } from "../hooks/useSpotlight.js";
import { education } from "../data/content.js";

const isOngoing = (period) => /ongoing|present/i.test(period);

function DegreeCard({ item, index }) {
  const spotlight = useSpotlight();
  const ongoing = isOngoing(item.period);

  return (
    <motion.article
      ref={spotlight.ref}
      onMouseMove={spotlight.onMouseMove}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="card-premium spotlight group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 md:p-8"
    >
      {/* Big faint number in the corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none !absolute -right-2 -top-6 select-none font-display text-[7rem] font-semibold leading-none text-ink/[0.05] transition-colors duration-500 group-hover:text-gold/[0.12] md:text-[9rem]"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="relative flex items-center justify-between gap-3">
        <IconTile icon={FaGraduationCap} color={index % 2 ? "gold" : "accent"} size="lg" />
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

      <p className="relative mt-6 font-display text-2xl font-medium tracking-wide text-gold md:text-3xl">{item.period}</p>
      <h3 className="relative mt-3 font-display text-xl font-medium leading-snug text-ink md:text-2xl">{item.degree}</h3>
      <p className="relative mt-2 inline-flex items-center gap-2 text-sm font-medium text-accent">
        <FaUniversity size={13} />
        {item.institution}
      </p>
      <p className="relative mt-4 text-sm leading-relaxed text-ink-muted md:text-[1rem]">{item.description}</p>

      {/* Glowing bar that grows on hover */}
      <div className="relative mt-auto pt-7">
        <span className="block h-[3px] w-14 rounded-full bg-gradient-to-r from-gold to-accent transition-all duration-500 group-hover:w-full" />
      </div>
    </motion.article>
  );
}

export default function Education() {
  const journeyRef = useRef(null);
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
          {/* Journey line: fills from left to right as you scroll; one dot per degree */}
          <div aria-hidden="true" className="relative mb-8 hidden h-6 md:block">
            <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line" />
            <motion.span
              style={{ scaleX: fill }}
              className="absolute inset-x-0 top-1/2 h-[2px] origin-left -translate-y-1/2 bg-gradient-to-r from-gold via-accent to-gold"
            />
            <div className="absolute inset-0 grid grid-cols-2 gap-6">
              {education.map((item, i) => (
                <span key={item.degree} className="relative flex items-center">
                  <span className="absolute left-8 grid h-6 w-6 place-items-center rounded-full border border-gold/60" style={{ background: "rgb(var(--color-base))" }}>
                    <span className={`h-2.5 w-2.5 rounded-full ${i % 2 ? "bg-gold" : "bg-accent"}`} />
                  </span>
                </span>
              ))}
            </div>
          </div>

          <ol className="grid auto-rows-fr gap-5 md:grid-cols-2 md:gap-6">
            {education.map((item, i) => (
              <li key={item.degree}>
                <DegreeCard item={item} index={i} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

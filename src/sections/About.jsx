import { FiArrowRight, FiArrowUpRight, FiClock, FiCode, FiFolder, FiLayers, FiServer, FiSmile, FiUsers } from "react-icons/fi";
import IconTile from "../components/IconTile.jsx";
import PulseDot from "../components/PulseDot.jsx";
import Reveal from "../components/Reveal.jsx";
import StatOrbit from "../components/StatOrbit.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { experience, profile, stats } from "../data/content.js";

// Per-stat icon colour, short orbit label and blurb, matched 1:1 with `stats` by index.
const STAT_META = [
  { short: "Experience", icon: FiClock, color: "#3B82F6", blurb: "Learning and building something new every day." },
  { short: "Projects", icon: FiFolder, color: "#8B5CF6", blurb: "Real solutions, shipped for real people." },
  { short: "Technologies", icon: FiLayers, color: "#14B8A6", blurb: "From frontend to backend, always exploring." },
  { short: "Satisfaction", icon: FiSmile, color: "gold", blurb: "Because good work speaks for itself." },
];

// Three short highlights beside the bio (facts from the rest of the site).
const HIGHLIGHTS = [
  { icon: FiServer, color: "#3B82F6", title: "End-to-end delivery", text: "From data model and APIs to the finished, deployed interface." },
  { icon: FiCode, color: "accent", title: "Code that lasts", text: "Clean APIs, secure auth and code the next developer can read." },
  { icon: FiUsers, color: "gold", title: "Real clients", text: "Websites and platforms for NGOs, businesses and products in Nepal." },
];

const CURRENT_JOB = experience.find((job) => job.current);

const ORBIT_ITEMS = stats.map((stat, i) => ({ key: stat.label, ...stat, ...STAT_META[i % STAT_META.length] }));

export default function About() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section id="about" className="relative overflow-hidden py-16 md:py-28">
      {/* Soft colour pools so the section isn't flat */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-24 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[110px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-gold/10 blur-[110px]" />

      <div className="container-x relative">
        <SectionHeading eyebrow="About Me" title="A little about how I work" />

        <div className="grid gap-12 md:grid-cols-12 md:items-start md:gap-10">
          <div className="md:col-span-6">
            {CURRENT_JOB && (
              <Reveal>
                <a
                  href={CURRENT_JOB.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold text-accent transition-colors hover:border-accent/60"
                >
                  <PulseDot className="bg-accent" />
                  Currently {CURRENT_JOB.role} at {CURRENT_JOB.company}
                  <FiArrowUpRight size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Reveal>
            )}

            <Reveal>
              <p className="mt-6 border-l-2 border-gold/60 pl-5 font-display text-lg leading-relaxed text-ink sm:text-xl md:pl-6">
                {profile.bio}
              </p>
            </Reveal>

            <ul className="mt-8 grid gap-3">
              {HIGHLIGHTS.map((h, i) => (
                <Reveal
                  as="li"
                  key={h.title}
                  delay={0.05 * i}
                  whileHover={{ x: 4 }}
                  className="card-premium group flex items-start gap-4 rounded-2xl px-4 py-3.5"
                >
                  <IconTile icon={h.icon} color={h.color} size="md" />
                  <div>
                    <p className="text-sm font-semibold text-ink">{h.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-ink-muted">{h.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal>
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-gold"
              >
                See my work
                <FiArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </Reveal>
          </div>

          <div className="md:col-span-6 md:pl-6">
            <StatOrbit items={ORBIT_ITEMS} />
          </div>
        </div>
      </div>
    </section>
  );
}

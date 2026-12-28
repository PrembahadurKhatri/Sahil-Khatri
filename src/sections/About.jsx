import { FiClock, FiFolder, FiLayers, FiSmile } from "react-icons/fi";
import Reveal from "../components/Reveal.jsx";
import StatOrbit from "../components/StatOrbit.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { profile, stats } from "../data/content.js";

// Per-stat icon colour, short orbit label and blurb, matched 1:1 with `stats` by index.
const STAT_META = [
  { short: "Experience", icon: FiClock, color: "#3B82F6", blurb: "Learning and building something new every day." },
  { short: "Projects", icon: FiFolder, color: "#8B5CF6", blurb: "Real solutions, shipped for real people." },
  { short: "Technologies", icon: FiLayers, color: "#14B8A6", blurb: "From frontend to backend, always exploring." },
  { short: "Satisfaction", icon: FiSmile, color: "gold", blurb: "Because good work speaks for itself." },
];

const ORBIT_ITEMS = stats.map((stat, i) => ({ key: stat.label, ...stat, ...STAT_META[i % STAT_META.length] }));

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-16 md:py-28">
      {/* Soft colour pools so the section isn't flat */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-24 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[110px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-gold/10 blur-[110px]" />

      <div className="container-x relative">
        <SectionHeading eyebrow="About Me" title="A little about how I work" />

        <div className="grid gap-12 md:grid-cols-12 md:items-start md:gap-10">
          <div className="md:col-span-6">
            <Reveal>
              <p className="border-l-2 border-gold/60 pl-5 font-display text-lg leading-relaxed text-ink sm:text-xl md:pl-6 md:text-2xl">
                {profile.bio}
              </p>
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

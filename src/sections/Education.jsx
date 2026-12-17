import { FaGraduationCap } from "react-icons/fa";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import IconTile from "../components/IconTile.jsx";
import { education } from "../data/content.js";

export default function Education() {
  return (
    <section id="education" className="relative py-16 md:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Education" title="Academic background" />

        <div>
          <div>
            <ol className="relative pl-12">
              <span
                className="absolute left-[19px] top-0 h-full w-px"
                style={{ background: "linear-gradient(rgb(var(--color-gold)), rgb(var(--color-accent)))" }}
                aria-hidden="true"
              />

              {education.map((item, i) => (
                <Reveal as="li" key={item.degree} delay={i * 0.08} className="group relative pb-10 last:pb-0">
                  <span className="absolute -left-12 top-1">
                    <IconTile icon={FaGraduationCap} color={i % 2 ? "gold" : "accent"} size="md" className="!h-10 !w-10" />
                  </span>
                  <div className="card-premium rounded-3xl p-5 md:p-7">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">{item.period}</span>
                    <h3 className="mt-2 font-display text-xl font-medium text-ink md:text-2xl">{item.degree}</h3>
                    <p className="mt-1 text-sm font-medium text-accent">{item.institution}</p>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-muted md:text-[1rem]">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

        </div>
      </div>
    </section>
  );
}

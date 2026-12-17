import { FaWhatsapp } from "react-icons/fa";
import { profile } from "../data/content.js";

// Little four-point stars that twinkle around the button (top/left in %, size px, delay s).
const SPARKS = [
  [-14, 18, 12, 0],
  [8, 96, 9, 0.6],
  [70, 104, 11, 1.2],
  [100, 30, 8, 1.8],
  [38, -16, 10, 2.4],
];

function Spark({ top, left, size, delay }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="wa-spark pointer-events-none absolute text-[#d9ffe6]"
      style={{ top: `${top}%`, left: `${left}%`, width: size, height: size, animationDelay: `${delay}s` }}
    >
      <path fill="currentColor" d="M12 0c.8 6.4 4.8 10.4 12 12-7.2 1.6-11.2 5.6-12 12-.8-6.4-4.8-10.4-12-12C7.2 10.4 11.2 6.4 12 0Z" />
    </svg>
  );
}

export default function WhatsAppButton() {
  const message = encodeURIComponent(`Hi ${profile.name}, I found your portfolio and would like to connect.`);
  const href = `https://wa.me/${profile.whatsapp}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="wa-button group fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full text-white md:bottom-6 md:right-6 md:h-16 md:w-16"
    >
      {/* Expanding rings */}
      <span aria-hidden="true" className="wa-ring absolute inset-0 rounded-full" />
      <span aria-hidden="true" className="wa-ring absolute inset-0 rounded-full" style={{ animationDelay: "1.2s" }} />
      {/* Rotating light around the edge */}
      <span aria-hidden="true" className="wa-halo absolute -inset-[3px] rounded-full" />
      {/* The button itself, with a shine that sweeps across */}
      <span className="relative inline-flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#25D366] shadow-[0_10px_28px_-6px_rgb(37_211_102_/_0.7)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
        <span aria-hidden="true" className="wa-shine absolute inset-y-0 -left-1/2 w-1/2" />
        <FaWhatsapp className="relative h-8 w-8 drop-shadow md:h-9 md:w-9" />
      </span>
      {SPARKS.map(([top, left, size, delay]) => (
        <Spark key={`${top}-${left}`} top={top} left={left} size={size} delay={delay} />
      ))}
    </a>
  );
}

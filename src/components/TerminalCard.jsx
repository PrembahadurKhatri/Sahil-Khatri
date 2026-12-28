import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// The code shown in the hero terminal, as coloured tokens per line.
const LINES = [
  [["kw", "const "], ["id", "developer"], ["pn", " = {"]],
  [["pn", "  "], ["key", "stack"], ["pn", ": ["], ["str", '"MERN"'], ["pn", ", "], ["str", '"Next.js"'], ["pn", "],"]],
  [["pn", "  "], ["key", "focus"], ["pn", ": "], ["str", '"Clean code"'], ["pn", ","]],
  [["pn", "};"]],
];
const TOTAL = LINES.reduce((n, line) => n + line.reduce((m, [, t]) => m + t.length, 0), 0);
const COLORS = {
  kw: "text-[#c678dd]",
  id: "text-[#61afef]",
  key: "text-[#e5c07b]",
  str: "text-[#98c379]",
  pn: "text-[#abb2bf]",
};

/**
 * Terminal-style card that types its code out once `start` becomes true
 * (after the loading screen), so nothing shows before the site has opened.
 */
export default function TerminalCard({ start, className = "" }) {
  const reduceMotion = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const done = typed >= TOTAL;

  useEffect(() => {
    if (!start) return;
    if (reduceMotion) {
      setTyped(TOTAL);
      return;
    }
    let n = 0;
    let timer;
    // Short pause after the window appears, then type ~30 characters a second.
    const begin = setTimeout(function step() {
      n += 1;
      setTyped(n);
      if (n < TOTAL) timer = setTimeout(step, 32);
    }, 650);
    return () => {
      clearTimeout(begin);
      clearTimeout(timer);
    };
  }, [start, reduceMotion]);

  // Reveal the first `typed` characters, keeping each token's colour.
  let left = typed;
  const rendered = LINES.map((line) =>
    line.map(([kind, text]) => {
      const part = text.slice(0, Math.max(0, left));
      left -= text.length;
      return [kind, part];
    })
  );
  const cursorLine = Math.max(0, rendered.findIndex((line) => line.some(([, p], i) => p.length < line[i][1].length)));

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={start ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`overflow-hidden rounded-xl border border-white/10 bg-[#0b0f0d]/95 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6),0_0_0_1px_rgba(70,186,134,0.15)] backdrop-blur ${className}`}
      aria-label='const developer = { stack: ["MERN", "Next.js"], focus: "Clean code" };'
    >
      {/* Title bar */}
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#151a17] px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-[10px] text-white/45">~/prem — developer.ts</span>
      </div>

      {/* Prompt + typed code */}
      <div className="px-3.5 pb-3.5 pt-2.5 font-mono text-[10.5px] leading-[1.7] sm:text-[11.5px]" aria-hidden="true">
        <div className="text-white/50">
          <span className="text-[#46ba86]">➜</span> <span className="text-[#61afef]">~/prem</span> cat developer.ts
        </div>
        {rendered.map((line, li) => (
          <div key={li} className="min-h-[1.7em] whitespace-pre">
            {line.map(([kind, part], ti) => (
              <span key={ti} className={COLORS[kind]}>
                {part}
              </span>
            ))}
            {!done && li === cursorLine && <span className="term-cursor" />}
          </div>
        ))}
        {done && (
          <div className="text-white/50">
            <span className="text-[#46ba86]">➜</span> <span className="text-[#61afef]">~/prem</span> <span className="term-cursor" />
          </div>
        )}
      </div>
    </motion.div>
  );
}

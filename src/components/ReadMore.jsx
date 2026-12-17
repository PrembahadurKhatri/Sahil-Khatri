import { useEffect, useRef, useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

/**
 * A paragraph cut to a few lines with a "Read more" toggle. `extra` is shown
 * only when expanded (e.g. a list of highlights). The toggle appears only when
 * something is actually hidden: the text is cut off, or there is `extra`.
 * The parent owns the open state so a section can tell when a card is open.
 */
export default function ReadMore({ text, extra = null, open, onToggle, lines = 2, className = "" }) {
  const clamp = lines === 3 ? "line-clamp-3" : "line-clamp-2";
  const ref = useRef(null);
  const [cutOff, setCutOff] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      if (!open) setCutOff(el.scrollHeight > el.clientHeight + 1);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [open, text]);

  const needsToggle = Boolean(extra) || cutOff;

  return (
    <div className={className}>
      <p ref={ref} className={`text-sm leading-relaxed text-ink-muted md:text-[0.95rem] ${open ? "" : clamp}`}>
        {text}
      </p>
      {open && extra}
      {needsToggle && (
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-accent transition-colors hover:text-gold"
        >
          {open ? "Read less" : "Read more"}
          {open ? <FiChevronUp size={13} /> : <FiChevronDown size={13} />}
        </button>
      )}
    </div>
  );
}

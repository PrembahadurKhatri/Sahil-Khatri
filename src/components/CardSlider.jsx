import { Children, useCallback, useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

/**
 * A section whose cards sit side by side in one row that the visitor moves
 * by hand: arrow buttons, the dots, swiping on touch screens or dragging with
 * the mouse. Scrolling the page up or down never moves the row.
 *
 * `cardClassName` sets each card's width (per breakpoint).
 */
export default function CardSlider({ id, heading, children, cardClassName }) {
  const trackRef = useRef(null);
  const drag = useRef(null);
  const [active, setActive] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const cards = Children.toArray(children);
  const count = cards.length;

  // Work out which card is first in view and whether either arrow can move.
  const update = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    setCanPrev(t.scrollLeft > 4);
    setCanNext(t.scrollLeft < max - 4);
    const items = Array.from(t.children);
    if (t.scrollLeft >= max - 4) {
      setActive(count - 1);
      return;
    }
    let best = 0;
    let bestDist = Infinity;
    items.forEach((el, i) => {
      const d = Math.abs(el.offsetLeft - t.offsetLeft - t.scrollLeft);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setActive(best);
  }, [count]);

  useEffect(() => {
    update();
    const t = trackRef.current;
    const ro = new ResizeObserver(update);
    if (t) ro.observe(t);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const goTo = (i) => {
    const t = trackRef.current;
    const el = t?.children[Math.max(0, Math.min(count - 1, i))];
    if (el) t.scrollTo({ left: el.offsetLeft - t.offsetLeft, behavior: "smooth" });
  };

  // Mouse drag (touch screens already swipe natively).
  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const t = trackRef.current;
    drag.current = { x: e.clientX, left: t.scrollLeft, moved: false };
    t.style.scrollSnapType = "none";
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 5) drag.current.moved = true;
    trackRef.current.scrollLeft = drag.current.left - dx;
  };
  const endDrag = () => {
    if (!drag.current) return;
    const t = trackRef.current;
    const moved = drag.current.moved;
    drag.current = null;
    t.style.scrollSnapType = "";
    if (moved) {
      // Don't let the drag count as a click on a link inside a card.
      const block = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      t.addEventListener("click", block, { capture: true, once: true });
      setTimeout(() => t.removeEventListener("click", block, { capture: true }), 0);
      goTo(active);
    }
  };

  const arrow =
    "grid h-10 w-10 place-items-center rounded-full border border-line bg-surface/70 text-ink backdrop-blur transition hover:border-gold/60 hover:text-gold disabled:pointer-events-none disabled:opacity-35";

  return (
    <section id={id} className="relative py-16 md:py-32">
      <div className="container-x relative">
        {heading}

        <div
          ref={trackRef}
          onScroll={update}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          className="no-scrollbar -my-3 flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto overscroll-x-contain py-3 md:cursor-grab md:gap-6 md:active:cursor-grabbing"
        >
          {cards.map((card, i) => (
            <div key={i} className={`flex shrink-0 snap-start [&>*]:w-full ${cardClassName}`}>
              {card}
            </div>
          ))}
        </div>

        {count > 1 && (
          <div className="mt-6 flex items-center justify-center gap-4 md:mt-8">
            <button type="button" aria-label="Previous" className={arrow} disabled={!canPrev} onClick={() => goTo(active - 1)}>
              <FiChevronLeft />
            </button>
            <span className="font-display text-sm tabular-nums text-ink-muted">
              {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <div className="flex gap-1.5">
              {cards.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to card ${i + 1}`}
                  onClick={() => goTo(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-gold" : "w-1.5 bg-line hover:bg-ink-faint"}`}
                />
              ))}
            </div>
            <button type="button" aria-label="Next" className={arrow} disabled={!canNext} onClick={() => goTo(active + 1)}>
              <FiChevronRight />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

import { Children, useRef } from "react";

/**
 * A section whose cards sit in one row that the visitor scrolls sideways when
 * they want to: swipe on touch screens, trackpad / shift+wheel, the slim
 * scrollbar, or click-and-drag with the mouse. No arrows, and scrolling the
 * page up or down never moves the row. A partly visible card at the edge
 * hints that there is more.
 *
 * `cardClassName` sets each card's width (per breakpoint).
 */
export default function CardSlider({ id, heading, children, cardClassName = "" }) {
  const trackRef = useRef(null);
  const drag = useRef(null);
  const cards = Children.toArray(children);

  // Mouse drag (touch screens already swipe natively).
  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { x: e.clientX, left: trackRef.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      trackRef.current.style.scrollSnapType = "none";
    }
    if (d.moved) trackRef.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const t = trackRef.current;
    t.style.scrollSnapType = "";
    if (d.moved) {
      // A drag must not count as a click on a link inside a card.
      const block = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      t.addEventListener("click", block, { capture: true, once: true });
      setTimeout(() => t.removeEventListener("click", block, { capture: true }), 0);
    }
  };

  return (
    <section id={id} className="relative py-16 md:py-32">
      <div className="container-x relative">{heading}</div>

      {/* Runs edge to edge so card shadows are never cut off; padding lines the
          first card up with the heading above. */}
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        className="slider-track -mb-8 -mt-4 flex snap-x snap-proximity items-stretch gap-4 overflow-x-auto overscroll-x-contain pb-12 pt-4 md:cursor-grab md:gap-6 md:active:cursor-grabbing"
      >
        {cards.map((card, i) => (
          <div key={i} className={`flex shrink-0 snap-start select-none [&>*]:w-full ${cardClassName}`}>
            {card}
          </div>
        ))}
      </div>
    </section>
  );
}

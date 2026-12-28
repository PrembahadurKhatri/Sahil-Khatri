import { Children } from "react";

/**
 * A section of cards. On phones the cards sit in one row the visitor swipes
 * through (the next card peeks in at the edge); from tablet width up every
 * card is shown at once in a grid. No arrows, no scroll-driven movement.
 *
 * `cardClassName` sets each card's width in the phone row, `gridClassName`
 * the grid columns from tablet width up.
 */
export default function CardSlider({ id, heading, children, cardClassName = "", gridClassName = "md:grid-cols-2" }) {
  const cards = Children.toArray(children);

  return (
    <section id={id} className="relative py-16 md:py-32">
      <div className="container-x relative">
        {heading}

        <div
          className={`no-scrollbar -mx-5 -my-3 flex snap-x snap-mandatory scroll-px-5 items-stretch gap-4 overflow-x-auto overscroll-x-contain px-5 py-3 sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:my-0 md:grid md:gap-6 md:overflow-visible md:p-0 ${gridClassName}`}
        >
          {cards.map((card, i) => (
            <div key={i} className={`flex shrink-0 snap-start [&>*]:w-full md:w-auto ${cardClassName}`}>
              {card}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

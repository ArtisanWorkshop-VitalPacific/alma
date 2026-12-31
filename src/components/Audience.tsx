import { audiences } from "@/content/site";
import { Reveal } from "./Reveal";

/**
 * Two Harvey-style panels for the offices that commission the work.
 * The backgrounds are original distressed-paper textures, not Harvey's files.
 */
export function Audience() {
  return (
    <section
      id="audiences"
      aria-labelledby="audiences-heading"
      className="section bg-paper"
    >
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="sec-label">{audiences.label}</p>
          <h2 id="audiences-heading" className="t-heading">
            {audiences.heading}
          </h2>
        </Reveal>

        <div className="audience-grid sec-body">
          {audiences.cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 90} className="h-full">
              <article className={`audience-card paper-${card.tone} on-dark`}>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <a href={card.href} className="btn btn-ghost">
                  {card.cta}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

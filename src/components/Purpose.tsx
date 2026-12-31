import Image from "next/image";
import { photos } from "@/content/images";
import { purpose } from "@/content/site";
import { Reveal } from "./Reveal";
import { Heading } from "./Section";

/**
 * Why a university commissions the work. Four image-led tiles carry the
 * argument. The remaining notes keep the rest of the original meaning in
 * a quieter row beneath.
 */
export function Purpose() {
  return (
    <section
      id="purpose"
      aria-labelledby="purpose-heading"
      className="section bg-paper"
    >
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="sec-label">{purpose.label}</p>
          <h2 id="purpose-heading" className="t-heading">
            <Heading text={purpose.heading} accent={purpose.accent} />
          </h2>
          <p className="t-lead">{purpose.lead}</p>
        </Reveal>

        <ul className="purpose-grid sec-body">
          {purpose.reasons.map((reason, index) => (
            <Reveal as="li" key={reason.title} delay={index * 80}>
              <article className="purpose-tile">
                <div className="purpose-photo">
                  <Image
                    src={photos[reason.photo].src}
                    alt={reason.alt}
                    fill
                    sizes="(min-width: 66.75rem) 560px, (min-width: 45.875rem) 46vw, 92vw"
                    placeholder="blur"
                    blurDataURL={photos[reason.photo].blurDataURL}
                    className="object-cover"
                  />
                </div>
                <div className={`purpose-caption paper-${reason.tone}`}>
                  <h3>{reason.title}</h3>
                  <p>{reason.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <ul className="purpose-notes">
          {purpose.notes.map((note) => (
            <li key={note.title}>
              <h3>{note.title}</h3>
              <p>{note.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

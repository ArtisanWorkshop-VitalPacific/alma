import Image from "next/image";
import { photos } from "@/content/images";
import { library } from "@/content/site";
import { Reveal } from "./Reveal";

/**
 * The story library, told through the people whose profiles it holds.
 * There is no interface drawing and no sample dashboard.
 */
export function Library() {
  return (
    <section
      id="library"
      aria-labelledby="library-heading"
      className="section bg-mist"
    >
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="sec-label">{library.label}</p>
          <h2 id="library-heading" className="t-heading">
            {library.heading}
          </h2>
          <p className="t-lead">{library.lead}</p>
        </Reveal>

        <ul className="library-portraits sec-body">
          {library.portraits.map((person, index) => (
            <Reveal as="li" key={person.label} delay={index * 70}>
              <div className="person-photo">
                <Image
                  src={photos[person.photo].src}
                  alt={person.alt}
                  fill
                  sizes="(min-width: 66.75rem) 280px, (min-width: 45.875rem) 23vw, 45vw"
                  placeholder="blur"
                  blurDataURL={photos[person.photo].blurDataURL}
                  className="object-cover"
                />
              </div>
              <p className="library-portrait-label">{person.label}</p>
            </Reveal>
          ))}
        </ul>

        <ul className="library-offices">
          {library.offices.map((office, index) => (
            <Reveal as="li" key={office.title} delay={index * 60}>
              <h3>{office.title}</h3>
              <p>{office.body}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="library-note">
          <h3 id="search" className="t-display-2 scroll-mt-24">
            {library.method.heading}
          </h3>
          <p>{library.method.body}</p>
          <p className="library-note-aside">{library.method.note}</p>
        </Reveal>

        <Reveal className="library-note">
          <h3 id="connections" className="t-display-2 scroll-mt-24">
            {library.connections.heading}
          </h3>
          <p>{library.connections.body}</p>
        </Reveal>
      </div>
    </section>
  );
}

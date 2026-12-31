"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import Image from "next/image";
import { useRef } from "react";
import { photos } from "@/content/images";
import { cta, hero } from "@/content/site";
import { HeroMock } from "./HeroMock";

gsap.registerPlugin(useGSAP, SplitText);

/**
 * The story leads. The headline sits over the darkened campus painting,
 * and the Story Center mock is framed on that same painting below.
 *
 * Motion, skipped when the visitor asks for reduced motion: the headline
 * rises line by line, then the sentences and the button follow.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [first, second] = hero.body;

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;

      const title = section.querySelector<HTMLElement>(".t-hero");
      const lead = section.querySelector<HTMLElement>(".hero-lead");
      const button = section.querySelector<HTMLElement>(".hero-actions");
      if (!title || !lead || !button) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .fromTo(
            lead,
            { autoAlpha: 0, y: 16 },
            { autoAlpha: 1, y: 0, duration: 0.8 },
            0.55,
          )
          .fromTo(
            button,
            { autoAlpha: 0, y: 12 },
            { autoAlpha: 1, y: 0, duration: 0.7 },
            0.72,
          );

        SplitText.create(title, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            gsap.set(title, { opacity: 1 });
            return gsap.from(self.lines, {
              yPercent: 108,
              duration: 1.05,
              stagger: 0.1,
              ease: "power4.out",
              delay: 0.08,
            });
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="hero">
      <div className="hero-painting">
        <Image
          src={photos.hero.src}
          alt=""
          fill
          sizes="100vw"
          quality={85}
          placeholder="blur"
          blurDataURL={photos.hero.blurDataURL}
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div className="wrap hero-copy">
        <h1 className="t-hero">{hero.heading}</h1>
        <div className="hero-aside">
          <p className="hero-lead">
            {first} {second}
          </p>
          <div className="hero-actions">
            <a href={cta.href} className="btn btn-light hero-cta">
              {cta.label}
            </a>
            <a href="#story" className="hero-secondary">
              Our work with Biola
            </a>
          </div>
        </div>
      </div>
      <HeroMock />
    </section>
  );
}

import { pullQuote } from "@/content/site";
import { Reveal } from "./Reveal";

/** A single sentence already used on the page, set large over distressed paper. */
export function PullQuote() {
  return (
    <section aria-label="A sentence from the page" className="pull-quote paper-wine on-dark">
      <div className="wrap">
        <Reveal>
          <p>{pullQuote.text}</p>
        </Reveal>
      </div>
    </section>
  );
}

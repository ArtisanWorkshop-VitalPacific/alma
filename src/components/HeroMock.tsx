/**
 * A drawn Story Center for a fictional university. Every figure is sample
 * data. Story titles are bars, as elsewhere on the page. The drawing is
 * hidden from assistive technology; the caption beside it is not.
 */

const months = [28, 34, 31, 42, 48, 45, 56, 62, 58, 71, 78, 86];

const audiences = [
  { label: "Alumni", current: 86, prior: 64 },
  { label: "Adjuncts", current: 42, prior: 38 },
  { label: "Professors", current: 54, prior: 47 },
  { label: "Staff", current: 33, prior: 29 },
  { label: "Friends", current: 27, prior: 41, attention: true },
];

const stories = [
  { width: 92, uses: "48 uses" },
  { width: 78, uses: "36 uses" },
  { width: 64, uses: "29 uses" },
  { width: 51, uses: "21 uses" },
  { width: 40, uses: "16 uses" },
];

export function HeroMock() {
  return (
    <div className="hero-stage">
      <div className="story-center" aria-hidden="true">
        <aside className="sc-side">
          <p className="sc-brand">Alma</p>
          <ul>
            <li className="is-current">Stories</li>
            <li>Interviews</li>
            <li>Library</li>
            <li>Campaigns</li>
          </ul>
          <p className="sc-kicker">Recents</p>
          <ul>
            <li>Class of 1998 reunion</li>
          </ul>
          <p className="sc-kicker">Spaces</p>
          <ul>
            <li>Advancement</li>
            <li>Admissions</li>
          </ul>
        </aside>

        <div className="sc-main">
          <div className="sc-top">
            <p className="sc-title">Northmere University Story Center</p>
            <span className="sc-chip">This year</span>
          </div>

          <div className="sc-stats">
            <article>
              <p className="sc-num">128</p>
              <p className="sc-label">Stories published</p>
            </article>
            <article>
              <p className="sc-num">
                18% <span>+4%</span>
              </p>
              <p className="sc-label">Donor engagement lift</p>
            </article>
            <article>
              <p className="sc-num">4,260</p>
              <p className="sc-label">Alumni reached</p>
            </article>
          </div>

          <div className="sc-grid">
            <article className="sc-card">
              <div className="sc-card-head">
                <p>Stories published by month</p>
                <span className="sc-chip">12 months</span>
              </div>
              <div className="sc-months">
                {months.map((height, index) => (
                  <span key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
            </article>

            <article className="sc-card sc-wide-only">
              <div className="sc-card-head">
                <p>Stories by audience</p>
                <span className="sc-chip">This year</span>
              </div>
              <div className="sc-groups">
                {audiences.map((item) => (
                  <div key={item.label} className="sc-group">
                    <span
                      className={item.attention ? "is-wine" : "is-slate"}
                      style={{ height: `${item.current}%` }}
                    />
                    <span
                      className="is-grey"
                      style={{ height: `${item.prior}%` }}
                    />
                    <em>{item.label}</em>
                  </div>
                ))}
              </div>
              <p className="sc-legend">
                <span className="is-slate" /> This year
                <span className="is-grey" /> Prior year
                <span className="is-wine" /> Needs attention
              </p>
            </article>

            <article className="sc-card sc-span sc-wide-only">
              <div className="sc-card-head">
                <p>Top performing stories</p>
                <span className="sc-chip">Past term</span>
              </div>
              <ol className="sc-ranks">
                {stories.map((story) => (
                  <li key={story.uses}>
                    <span className="sc-rank-bar" style={{ width: `${story.width}%` }} />
                    <span>{story.uses}</span>
                  </li>
                ))}
              </ol>
            </article>
          </div>
        </div>
      </div>
      <p className="hero-mock-note">Illustration with sample data.</p>
    </div>
  );
}

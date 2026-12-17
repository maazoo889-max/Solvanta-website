import { company, contact } from "./data";
export function Logo() {
  return (
    <span className="company-logo">
      <img
        className="logo"
        alt={company}
        src="/logo.webp"
        width={1600}
        height={533}
        fetchPriority="high"
      />
      <svg className="company-suffix" viewBox="0 0 1600 533" aria-hidden="true">
        <text x="460" y="468" textLength="1070" lengthAdjust="spacing">
          CONTRACTING L.L.C.
        </text>
      </svg>
    </span>
  );
}
export function Address() {
  return (
    <address>
      {contact.office}
      <a
        href={
          "https://www.google.com/maps/search/?api=1&query=" +
          encodeURIComponent(contact.office)
        }
      >
        Google Maps ↗
      </a>
      <a href="tel:+971505457612">{contact.phone}</a>
      <a href={"mailto:" + contact.email}>{contact.email}</a>
    </address>
  );
}
export function Drawing({ tower = false }: { tower?: boolean }) {
  return (
    <svg
      className="drawing"
      viewBox={tower ? "0 0 832 466" : "0 0 1774 887"}
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {tower ? (
        <>
          <path d="M80 466L375 0M180 466L394 0M428 466L456 0M680 466L534 0M832 420L588 0M0 440L467 3L832 345M436 466L593 110L832 310" />
          {Array.from({ length: 21 }, (_, i) => (
            <path key={i} d={`M${70 + i * 38} 466L${375 + i * 11} 0`} />
          ))}
          {[60, 100, 161, 248, 360, 475].map((y) => (
            <path key={y} d={`M0 ${y + 390}L480 ${y}L832 ${y + 250}`} />
          ))}
        </>
      ) : (
        <>
          <path d="M427 850L432 822L508 772L519 716L844 420L853 423L1241 61L1774 343M1241 61V392L1774 557M1241 392L851 614V423M845 420V462L810 485V716M508 772L810 542M810 485V720L1071 616L1774 716M1071 616V681L1774 752M1071 681L534 841M810 720L429 850M1227 698V829M1060 540L1774 663M1060 540L863 629V700M1060 540V620" />
          {Array.from({ length: 18 }, (_, i) => (
            <path
              key={i}
              d={`M${856 + i * 50} ${633 - Math.min(i, 4) * 23 + Math.max(i - 4, 0) * 9}v83 M${50 + i * 32} ${885 - i * 3}L1774 ${859 - i * 3}`}
            />
          ))}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M851 ${423 + i * 38}L1241 ${61 + i * 66}L1774 ${343 + i * 43}`}
            />
          ))}
        </>
      )}
    </svg>
  );
}
export function Blueprint({ tower = false }: { tower?: boolean }) {
  return (
    <section
      id={tower ? "structure" : "blueprint"}
      className={"plate gridpaper " + (tower ? "night" : "")}
    >
      <div className="spread">
        <h2 className="label">
          {tower ? "05 / Facade study" : "02 / From line to form"}
        </h2>
        <span>Study {tower ? "B" : "A"} — NTS</span>
      </div>
      <div className="sheet" style={{ aspectRatio: tower ? "832/466" : "2" }}>
        <Drawing tower={tower} />
        <img
          src={tower ? "/images/spire.webp" : "/images/mass.webp"}
          alt={
            tower
              ? "Vertical metal fins on a glazed tower"
              : "Concrete pavilion in perspective"
          }
        />
        <span className="measure">
          ← &nbsp; {tower ? "Grid B–B" : "Section A–A"} &nbsp; →
        </span>
        <div className="cutline" aria-hidden="true" />
        <input
          className="wipe"
          type="range"
          min="0"
          max="100"
          defaultValue="100"
          aria-label={
            tower ? "Facade photograph reveal" : "Pavilion photograph reveal"
          }
        />
      </div>
      <div className="spread">
        <span>Concept illustration</span>
        <button className="compare" aria-pressed="false">
          Compare drawing ↔
        </button>
      </div>
    </section>
  );
}

export function Manifesto() {
  return (
    <section id="about" className="manifesto">
      <div className="inset">
        <img
          src="/images/team.jpg"
          alt="Engineers checking a construction drawing on site"
        />
      </div>
      <div>
        <div className="label">01 / About SOLVANTA</div>
        <h2>
          A Contracting Partner Built on <b>Reliability.</b>
        </h2>
        <p>
          {company} is a UAE-based contracting company focused on delivering
          practical, dependable solutions across general contracting, civil
          works and solar installation. We combine organised project delivery,
          capable site teams and a commitment to safe, quality-conscious
          execution.
        </p>
        <div className="credentials">
          Established in 2026 <span>Dubai, UAE</span>
        </div>
      </div>
    </section>
  );
}
export function Overview() {
  return (
    <section className="overview">
      <div>
        <h2>Our Mission</h2>
        <p>
          To deliver dependable contracting solutions through responsible
          planning, professional coordination and quality-conscious execution.
        </p>
      </div>
      <div>
        <h2>Our Vision</h2>
        <p>
          To become a trusted contracting partner contributing to sustainable
          infrastructure and construction development in the UAE.
        </p>
      </div>
      <div>
        <h2>Health, Safety & Environment</h2>
        <p>
          Our approach starts with risk assessment, clear site briefings and
          appropriate personal protective equipment. Site teams review quality,
          material handling and waste management as work progresses.
        </p>
      </div>
      <div>
        <h2>Company Credentials</h2>
        <p>
          Trade Licence Number: 1675622
          <br />
          Issuing Authority: Dubai Department of Economy and Tourism.
        </p>
      </div>
    </section>
  );
}

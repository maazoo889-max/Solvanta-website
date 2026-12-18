import ServiceImage from "./ServiceImage";
import { company, contact, principles, divisions, scope } from "./data";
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

export function ProfileLink() {
  return (
    <a
      className="profileLink"
      href="/company-profile.pdf"
      download="SOLVANTA-Company-Profile.pdf"
    >
      Download company profile <span>PDF ↓</span>
    </a>
  );
}
export function Drawing() {
  return (
    <svg
      className="drawing"
      viewBox="0 0 1200 600"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
    >
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g
          key={i}
          transform={"translate(" + (-280 + i * 280) + " 0) skewX(-20)"}
        >
          <path d="M0 220h250v190H0zM0 315h250M125 220v190M62 220v190M188 220v190M0 268h250M0 363h250M125 410v130" />
        </g>
      ))}
    </svg>
  );
}
export function HSE() {
  return (
    <section id="hse" className="safety">
      <div className="inset">
        <ServiceImage
          photo="torque-verification"
          alt="SOLVANTA installer using a torque wrench on a solar support"
        />
      </div>
      <div>
        <div className="label">HSE &amp; Quality</div>
        <h2>
          Our approach to <b>site delivery</b>
        </h2>
        {principles.map(([title, body], i) => (
          <details key={title} open={i === 0}>
            <summary>{title}</summary>
            <p>{body}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function ServiceIndex() {
  return (
    <section id="services" className="divisions">
      <div className="label">Our services</div>
      <h2>
        Two divisions. <b>One project team.</b>
      </h2>
      <p className="scope">{scope}</p>
      <div className="divisionGrid">
        {divisions.map((d, i) => (
          <article key={d.title} id={"service-" + i}>
            <div className="divisionImage">
              <ServiceImage photo={d.photo} alt={d.alt} />
              <span>0{i + 1}</span>
            </div>
            <h3>{d.title}</h3>
            <p>{d.summary}</p>
            <ul className={i === 0 ? "installationCards" : "civilCards"}>
              {d.items.map(({ title, photo, alt }) => (
                <li key={photo}>
                  <ServiceImage
                    photo={photo}
                    alt={alt}
                    sizes="(max-width: 480px) 90vw, (max-width: 740px) 44vw, 22vw"
                  />
                  {title}
                </li>
              ))}
            </ul>
            <a className="textLink" href={"/contact#division-" + i}>
              Enquire about this division <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Manifesto({ full = false }: { full?: boolean }) {
  return (
    <section id="about" className="manifesto">
      <div className="inset">
        <ServiceImage
          photo="solar-tracker-installation"
          alt="SOLVANTA installer securing a solar tracker bearing"
        />
      </div>
      <div>
        <div className="label">About SOLVANTA</div>
        <h2>
          Engineering for <b>renewable energy</b> and infrastructure.
        </h2>
        <p>
          {company} is a Dubai-based building contractor focused on renewable
          energy, infrastructure and construction projects in the UAE.
        </p>
        <p>
          Our Mechanical &amp; Electrical Installation and Civil Contracting
          divisions welcome enquiries from solar EPC companies, contractors and
          developers. Specialist work is subject to the required approvals.
        </p>
        {full ? (
          <>
            <p>
              We focus on delivering dependable project solutions through
              professional execution, skilled resources, effective coordination
              and a strong commitment to health, safety, environmental
              responsibility and quality.
            </p>
            <p>
              With a forward-looking approach and a commitment to continuous
              improvement, we aim to build lasting relationships with clients,
              contractors, developers and business partners across the UAE.
            </p>
          </>
        ) : (
          <a className="profileLink" href="/about">
            More about SOLVANTA <span aria-hidden="true">↗</span>
          </a>
        )}
        <ProfileLink />
      </div>
    </section>
  );
}
const values = [
  [
    "Safety First",
    "Making health, safety and well-being our highest priority in every activity, operation and project.",
  ],
  ["Integrity", "Building relationships through honesty and transparency."],
  ["Quality", "Maintaining high standards in workmanship and execution."],
  [
    "Reliability",
    "Delivering commitments through responsible project management.",
  ],
  [
    "Innovation",
    "Embracing improved methods, technology and sustainable solutions.",
  ],
  [
    "Accountability",
    "Taking ownership of our responsibilities and performance.",
  ],
];
export function Overview() {
  return (
    <section className="overview">
      <div>
        <h2>Our Mission</h2>
        <p>
          To deliver reliable mechanical, electrical and civil contracting
          solutions through skilled workmanship, professional project execution,
          safe working practices and consistent quality.
        </p>
      </div>
      <div>
        <h2>Our Vision</h2>
        <p>
          To become a trusted contracting partner in the UAE and regional
          markets, recognised for technical capability, reliable delivery,
          innovation and commitment to excellence.
        </p>
      </div>
      <div className="values">
        <h2>Our Values</h2>
        <dl>
          {values.map(([title, description]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="commitment">
        <h2>Our Commitment</h2>
        <p>
          At Solvanta, we believe successful projects are built on strong
          foundations, technical competence and trust. We are committed to
          working closely with our clients and partners to provide practical,
          efficient and dependable contracting solutions.
        </p>
      </div>
    </section>
  );
}

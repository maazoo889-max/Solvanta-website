import ServiceImage from "./ServiceImage";
import { ServiceIndex, HSE, Manifesto, Overview } from "./sections";
import { Gallery, Enquiry } from "./interactive";
import { company, tagline } from "./data";
export default function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="depth">
          <div className="film">
            <ServiceImage
              hero
              sizes="100vw"
              photo="pv-module-installation"
              alt="Two SOLVANTA installers aligning a photovoltaic module on steel rails"
            />
          </div>
        </div>
        <div className="heroCopy">
          <div>
            <div className="label">{company}</div>
            <h1 aria-label={tagline}>
              <span>Building</span> <span>Foundations.</span>{" "}
              <span>Powering</span> <span>Tomorrow.</span>
            </h1>
          </div>
          <p>
            Solar and renewable energy installation, electrical infrastructure
            and civil contracting across the UAE.
          </p>
        </div>
      </section>
      <ServiceIndex />
      {process.env.SOLVANTA_STANDALONE === "true" ? (
        <>
          <Manifesto full />
          <Overview />
        </>
      ) : (
        <Manifesto />
      )}

      <Gallery />
      <HSE />
      <Enquiry />
    </>
  );
}

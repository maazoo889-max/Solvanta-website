import { Blueprint, Manifesto } from "./sections";
import { Gallery, ServiceIndex, Enquiry } from "./interactive";
import { company, tagline } from "./data";
export default function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="depth">
          <div className="film">
            <img
              fetchPriority="high"
              src="/images/hero.jpg"
              alt="Tower crane over a reinforced concrete building under construction"
            />
          </div>
        </div>
        <div className="heroCopy">
          <div>
            <div className="label">{company}</div>
            <h1 aria-label={tagline}>
              <span>Building</span> <span>Excellence.</span>{" "}
              <span>Delivering</span> <span>Reliability.</span>
            </h1>
          </div>
          <p>
            Dependable contracting, civil works and solar installation solutions
            across the United Arab Emirates.
          </p>
        </div>
      </section>
      <Manifesto />
      <ServiceIndex />
      <Blueprint />
      <Gallery />
      <Blueprint tower />
      <Enquiry />
    </>
  );
}

import { Navigation, Entrance } from "./interactive";
import Motion from "./motion";
import { Logo, Address } from "./sections";
import { company, tagline, services } from "./data";
export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Entrance />
      <Motion />
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Navigation />
      <main id="main">{children}</main>
      <footer>
        <div className="footerGrid">
          <div>
            <a className="brand" href="/" aria-label={company + " home"}>
              <Logo />
            </a>
            <p>{tagline}</p>
          </div>
          <div>
            <h2>Explore</h2>
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/services">Services</a>
            <a href="/projects">Our Projects</a>
            <a href="/contact">Contact Us</a>
          </div>
          <div>
            <h2>Our Services</h2>
            {services.map(([name], i) => (
              <a href={"/services#service-" + i} key={name}>
                {name}
              </a>
            ))}
          </div>
          <div>
            <h2>Dubai Office</h2>
            <Address />
          </div>
        </div>
        <div className="footline">
          <span>© 2026 {company} All rights reserved.</span>
          <a href="#main">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { company, services, works, contact } from "./data";
import { Logo, Address, Drawing } from "./sections";

export function Entrance() {
  const [skip, set] = useState(false);
  useEffect(() => {
    const cancel = (e: KeyboardEvent) => {
      if (e.key === "Escape") set(true);
    };
    window.addEventListener("keydown", cancel);
    return () => window.removeEventListener("keydown", cancel);
  }, []);
  return skip ? null : (
    <div
      className="intro"
      onAnimationEnd={(e) => {
        if (e.animationName === "curtain") e.currentTarget.inert = true;
      }}
    >
      <Drawing />
      <div className="brand">
        <Logo />
      </div>
      <button onClick={() => set(true)}>Skip intro ↗</button>
    </div>
  );
}
export function Navigation() {
  const [open, set] = useState(false);
  const path = usePathname();
  const links = [
    ["/", "Home"],
    ["/about", "About Us"],
    ["/services", "Services"],
    ["/projects", "Our Projects"],
    ["/contact", "Contact Us"],
  ];
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
    >
      <a className="brand" href="/" aria-label={company + " home"}>
        <Logo />
      </a>
      <button
        className="menu"
        ref={toggle}
        aria-controls="nav"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? "Close ×" : "Menu ☰"}
      </button>
      <nav id="nav" className={open ? "open" : ""} aria-label="Primary">
        {links.map(([href, name]) => (
          <a
            key={name}
            href={href}
            aria-current={path === href ? "page" : undefined}
            onClick={() => set(false)}
          >
            {name}
          </a>
        ))}
      </nav>
    </header>
  );
}
export function ServiceIndex() {
  const [active, set] = useState(0);
  const item = services[active];
  useEffect(() => {
    const sync = () => {
      const n = Number(location.hash.split("#service-")[1]);
      if (services[n]) set(n);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return (
    <section id="services" className={"services tone" + active}>
      <div className="material" aria-hidden="true">
        <img key={active} src={"/images/" + item[1] + ".jpg"} alt="" />
      </div>
      <div className="spread">
        <h2 className="label">02 / Our Services</h2>
        <span>
          Subject to applicable licensing, permissions and agreed project scope.
        </span>
      </div>
      <div className="serviceBody">
        <div>
          {services.map(([title], i) => (
            <button
              id={"service-" + i}
              className="service"
              key={title}
              aria-pressed={i === active}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") set(i);
              }}
              onFocus={() => set(i)}
              onClick={() => set(i)}
            >
              <small>0{i + 1}</small>
              {title}
              <span>↗</span>
            </button>
          ))}
        </div>
        <div className="study" aria-live="polite">
          <div className="studyPhoto">
            <img
              key={item[1]}
              src={"/images/" + item[1] + ".jpg"}
              alt={item[0] + " concept"}
            />
            <strong key={active}>0{active + 1}</strong>
          </div>
          <p key={item[0]}>{item[2]}</p>
        </div>
      </div>
    </section>
  );
}
export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, set] = useState(0);
  const item = works[current];
  function step(direction: number) {
    set((i) => (i + direction + works.length) % works.length);
    dialog.current?.scrollTo(0, 0);
  }
  return (
    <section id="projects" className="exhibition">
      <div className="spread">
        <h2 className="label">04 / Our Projects</h2>
        <span>Sample projects · Illustrative imagery</span>
      </div>
      <div className="track">
        {works.map(([title, img, type], i) => (
          <article className="frame" key={title}>
            <img
              src={"/images/" + img + ".jpg"}
              alt={title + " architectural study"}
            />
            <div className="frameText">
              <small>Sample / {type}</small>
              <h3>{title}</h3>
              <button
                className="textLink"
                aria-label={"Preview " + title}
                onClick={() => {
                  set(i);
                  dialog.current?.showModal();
                }}
              >
                View study <span>↗</span>
              </button>
            </div>
            <strong>0{i + 1}</strong>
          </article>
        ))}
      </div>
      <div className="rail">
        <div>
          <i />
        </div>
        <button aria-label="Previous project">←</button>
        <button aria-label="Next project">→</button>
      </div>
      <dialog
        ref={dialog}
        data-lenis-prevent
        aria-labelledby="studyTitle"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            step(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <div key={current} aria-live="polite">
          <img src={"/images/" + item[1] + ".jpg"} alt={item[0] + " concept"} />
          <small>Sample project / {item[2]}</small>
          <h3 id="studyTitle">{item[0]}</h3>
          <p>{item[3]}</p>
        </div>
        <button
          aria-label="Close preview"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <div className="studySteps">
          <button aria-label="Previous study" onClick={() => step(-1)}>
            ←
          </button>
          <small>
            0{current + 1} / 0{works.length}
          </small>
          <button aria-label="Next study" onClick={() => step(1)}>
            →
          </button>
        </div>
      </dialog>
    </section>
  );
}
export function Enquiry() {
  const [draft, set] = useState("");
  return (
    <section id="contact" className="contact gridpaper">
      <div className="label">06 / Contact Us</div>
      <h2>
        Let’s Build a Reliable <b>Partnership.</b>
      </h2>
      <div className="contactBody">
        <aside>
          <h3>{company}</h3>
          <Address />
          <p>
            Trade Licence Number: 1675622
            <br />
            Dubai Department of Economy and Tourism.
          </p>
        </aside>
        <form
          onInput={() => set("")}
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            const text = Array.from(
              data,
              ([k, v]) => k + ": " + String(v).trim(),
            ).join("\n");
            set(text);
            if (contact.email)
              window.location.href =
                "mailto:" +
                contact.email +
                "?subject=Project%20enquiry&body=" +
                encodeURIComponent(text);
          }}
        >
          <label>
            Your name
            <input
              name="Name"
              required
              pattern={".*\\S.*"}
              autoComplete="name"
              maxLength={100}
            />
          </label>
          <label>
            Email address
            <input
              name="Email"
              required
              type="email"
              autoComplete="email"
              maxLength={130}
            />
          </label>
          <label>
            Company (optional)
            <input name="Company" autoComplete="organization" maxLength={110} />
          </label>
          <label>
            Phone (optional)
            <input
              name="Phone"
              autoComplete="tel"
              type="tel"
              pattern={"[+0-9 \\(\\)\\-]{7,24}"}
            />
          </label>
          <label>
            Project location
            <input
              name="Location"
              required
              pattern={".*\\S.*"}
              maxLength={140}
            />
          </label>
          <label>
            Service
            <select name="Service" defaultValue="" required>
              <option value="" disabled>
                Select a service
              </option>
              {services.map(([n]) => (
                <option key={n}>{n}</option>
              ))}
              <option>Other</option>
            </select>
          </label>
          <label className="full">
            Project description
            <textarea
              required
              rows={3}
              maxLength={950}
              name="Brief"
              onChange={(e) =>
                e.target.setCustomValidity(
                  e.target.value.trim() ? "" : "Enter project details.",
                )
              }
            />
          </label>
          <div className="full">
            <p>
              {contact.email
                ? "This form opens an email draft. Review and send it in your mail app, or email info@solvanta.ae directly."
                : "Draft only. The enquiry inbox is not connected. Your details stay in this browser."}
            </p>
            <button className="magnetic textLink">
              {contact.email ? "Open email" : "Prepare enquiry"} <span>↗</span>
            </button>
          </div>
          {draft && (
            <div className="full" role="status">
              If your email app didn’t open, copy the draft below. No message
              was sent by the website.
              <textarea
                readOnly
                rows={8}
                aria-label="Enquiry draft"
                value={draft}
                onFocus={(e) => e.target.select()}
              />
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

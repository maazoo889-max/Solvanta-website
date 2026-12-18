"use client";
import ServiceImage from "./ServiceImage";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { company, divisions, works, contact } from "./data";
import { Logo, Address, Drawing, ProfileLink } from "./sections";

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
    ["/hse", "HSE & Quality"],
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
        <h2 className="label">Projects / Typical scopes</h2>
        <span>
          Illustrative examples only. No completed SOLVANTA projects are shown.
        </span>
      </div>
      <div className="track">
        {works.map(([title, img, type], i) => (
          <article className="frame" key={title}>
            <ServiceImage photo={img} alt={title + " illustration"} />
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
                Explore scope <span>↗</span>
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
          <ServiceImage
            photo={item[1]}
            sizes="90vw"
            alt={item[0] + " concept"}
          />
          <small>Illustration / {item[2]}</small>
          <h3 id="studyTitle">{item[4] ?? item[0]}</h3>
          {item[3].split("\n\n").map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <button
          aria-label="Close preview"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <div className="studySteps">
          <button aria-label="Previous scope" onClick={() => step(-1)}>
            ←
          </button>
          <small>
            0{current + 1} / 0{works.length}
          </small>
          <button aria-label="Next scope" onClick={() => step(1)}>
            →
          </button>
        </div>
      </dialog>
    </section>
  );
}
export function Enquiry() {
  const [division, setDivision] = useState("");
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const result = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function preset() {
      const match = location.hash.match(/^#division-([01])$/);
      if (!match) return;
      setDivision(divisions[Number(match[1])].title);
      setDraft("");
      setStatus("");
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "instant" });
    }
    preset();
    window.addEventListener("hashchange", preset);
    return () => window.removeEventListener("hashchange", preset);
  }, []);
  return (
    <section id="contact" className="contact gridpaper">
      <div className="label">Contact Us</div>
      <h2>
        Discuss your <b>project.</b>
      </h2>
      <div className="contactBody">
        <aside>
          <h3>{company}</h3>
          <Address />
          <p>
            For tenders and prequalification, include the project location,
            scope and submission deadline.
          </p>
          <ProfileLink />
        </aside>
        <form
          onInput={() => {
            setDraft("");
            setStatus("");
          }}
          onSubmit={(e) => {
            e.preventDefault();
            const fields = Array.from(
              new FormData(e.currentTarget),
              ([k, v]) => [k, String(v).trim()],
            ).filter(([, v]) => v);
            setDraft(fields.map(([k, v]) => k + ": " + v).join("\n"));
            requestAnimationFrame(() => result.current?.focus());
          }}
        >
          <label>
            Full name
            <input
              name="Name"
              required
              autoComplete="name"
              maxLength={80}
              pattern={".*\\S.*"}
            />
          </label>
          <label>
            Company (optional)
            <input name="Company" autoComplete="organization" maxLength={100} />
          </label>
          <label>
            Email address
            <input
              type="email"
              name="Email"
              autoComplete="email"
              required
              maxLength={120}
            />
          </label>
          <label>
            Phone (optional)
            <input
              name="Phone"
              autoComplete="tel"
              type="tel"
              maxLength={24}
              onChange={(e) =>
                e.target.setCustomValidity(
                  !e.target.value ||
                    (/^[+0-9 ()-]+$/.test(e.target.value) &&
                      /^\d{7,15}$/.test(e.target.value.replace(/\D/g, "")))
                    ? ""
                    : "Enter a phone number with 7 to 15 digits.",
                )
              }
            />
          </label>
          <label className="full">
            Division
            <select
              name="Division"
              value={division}
              required
              onChange={(e) => setDivision(e.target.value)}
            >
              <option value="" disabled>
                Select a division
              </option>
              {divisions.map((d) => (
                <option key={d.title}>{d.title}</option>
              ))}
              <option>Both divisions</option>
              <option>General enquiry</option>
            </select>
          </label>
          <label>
            Project location
            <input
              name="Location"
              required
              maxLength={120}
              pattern={".*\\S.*"}
            />
          </label>
          <label>
            Enquiry type
            <select name="Enquiry">
              <option>Request a quotation</option>
              <option>Tender invitation</option>
              <option>Prequalification</option>
              <option>Business partnership</option>
              <option>General enquiry</option>
            </select>
          </label>
          <label className="full">
            Project scope
            <textarea
              required
              name="Scope"
              rows={4}
              maxLength={950}
              placeholder="Describe the work, approximate quantities and key dates."
              onChange={(e) =>
                e.target.setCustomValidity(
                  e.target.value.trim() ? "" : "Describe the project scope.",
                )
              }
            />
          </label>
          <div className="full">
            <p>
              Review your enquiry before opening email or WhatsApp. This form
              does not send or store submissions on a server.
            </p>
            <button className="magnetic textLink">
              Review enquiry <span>→</span>
            </button>
          </div>
          {draft && (
            <div className="full draft" ref={result} tabIndex={-1}>
              <h3>Review your enquiry</h3>
              <textarea
                aria-label="Enquiry preview"
                readOnly
                value={draft}
                rows={9}
                onFocus={(e) => e.currentTarget.select()}
              />
              <p>
                {contact.whatsapp
                  ? "Check your message before sending."
                  : "WhatsApp opens a recipient picker. Confirm the intended recipient before sharing your information."}
              </p>
              <div className="sendOptions">
                <a
                  className="textLink"
                  href={
                    "mailto:" +
                    contact.email +
                    "?subject=" +
                    encodeURIComponent("Project enquiry — " + division) +
                    "&body=" +
                    encodeURIComponent(draft)
                  }
                >
                  Open email ↗
                </a>
                <a
                  className="textLink"
                  target="_blank"
                  rel="noreferrer"
                  href={
                    "https://wa.me/" +
                    contact.whatsapp +
                    "?text=" +
                    encodeURIComponent(draft)
                  }
                >
                  {contact.whatsapp ? "Chat on WhatsApp" : "Share via WhatsApp"}{" "}
                  ↗
                </a>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(draft);
                      setStatus("Enquiry copied.");
                    } catch {
                      result.current?.querySelector("textarea")?.select();
                      setStatus(
                        "Select Copy in your browser to copy the draft.",
                      );
                    }
                  }}
                >
                  Copy text
                </button>
              </div>
              <p role="status">{status}</p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

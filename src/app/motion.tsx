"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const query = (s: string) => document.querySelector<HTMLElement>(s);
    const all = (s: string) =>
      Array.from(document.querySelectorAll<HTMLElement>(s));
    const controller = new AbortController();
    const opts = { signal: controller.signal };
    const pinStart = () => "top " + (query("header")?.offsetHeight ?? 0) + "px";
    const localLinks = all("#nav a[href^='#']");
    if (localLinks.length) {
      const mark = () => {
        let current = localLinks[0];
        for (const link of localLinks) {
          const id = link.getAttribute("href")!.slice(1);
          const section = document.getElementById(id);
          if (
            section &&
            section.getBoundingClientRect().top <= innerHeight * 0.35
          )
            current = link;
        }
        if (current.hasAttribute("aria-current")) return;
        localLinks.forEach((link) => link.removeAttribute("aria-current"));
        current.setAttribute("aria-current", "location");
      };
      window.addEventListener("scroll", mark, opts);
      mark();
    }
    all(".sheet").forEach((sheet) => {
      const range = sheet.querySelector("input")!;
      const btn = sheet.closest(".plate")!.querySelector("button")!;
      const manual = (value: number) => {
        sheet.classList.add("manual");
        sheet.style.setProperty("--fraction", value + "%");
        range.value = String(value);
        btn.setAttribute("aria-pressed", String(value === 0));
        btn.textContent =
          value === 0 ? "Show photograph ↔" : "Compare drawing ↔";
      };
      range.addEventListener("input", () => manual(range.valueAsNumber), opts);
      btn.addEventListener(
        "click",
        () => manual(btn.getAttribute("aria-pressed") === "true" ? 100 : 0),
        opts,
      );
    });
    const track = query(".track");
    const frames = all(".frame");
    let pin: ScrollTrigger | undefined;
    let lenis: Lenis | undefined;
    function move(i: number, instant = false) {
      if (!track) return;
      const index = Math.max(0, Math.min(frames.length - 1, i));
      if (pin && lenis)
        lenis.scrollTo(
          pin.start + ((pin.end - pin.start) * index) / (frames.length - 1),
          { immediate: instant, duration: 0.85 },
        );
      else
        track.scrollTo({
          left: index * track.clientWidth,
          behavior: lenis ? "smooth" : "instant",
        });
    }
    if (track) {
      const progress = () => {
        const line = query(".rail i");
        if (line)
          line.style.transform =
            "scaleX(" +
            (1 + track.scrollLeft / track.clientWidth) / frames.length +
            ")";
      };
      progress();
      track.addEventListener("scroll", progress, opts);
      all(".rail button").forEach((btn, i) =>
        btn.addEventListener(
          "click",
          () =>
            move(
              Math.round(track.scrollLeft / track.clientWidth) + (i ? 1 : -1),
            ),
          opts,
        ),
      );
      frames.forEach((frame, i) =>
        frame.querySelector("button")!.addEventListener(
          "focus",
          (e) => {
            if (
              innerWidth >= 960 &&
              (e.target as HTMLElement).matches(":focus-visible")
            )
              move(i, true);
          },
          opts,
        ),
      );
    }
    media.add(
      {
        desktop: "(min-width:960px)",
        motion: "(prefers-reduced-motion:no-preference)",
        mobile: "(max-width:959px)",
      },
      (context) => {
        if (!context.conditions?.motion) return;
        const smooth = new Lenis({
          autoRaf: true,
          lerp: 0.11,
          anchors: true,
          prevent: () => !!query("dialog[open]"),
        });
        lenis = smooth;
        smooth.on("scroll", ScrollTrigger.update);
        if (query(".hero")) {
          const exit = gsap.timeline({
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "65% top",
              scrub: 0.28,
            },
          });
          exit.to(".heroCopy", { autoAlpha: 0, yPercent: -12, duration: 1 }, 0);
        }
        all(".plate").forEach((plate) => {
          const paths = plate.querySelectorAll<SVGPathElement>("path");
          paths.forEach((path) => {
            const length = path.getTotalLength();
            gsap.set(path, {
              strokeDasharray: length,
              strokeDashoffset: length,
            });
          });
          const desktop = innerWidth >= 960;
          const drawing = gsap.timeline({
            scrollTrigger: {
              trigger: plate,
              refreshPriority: plate.id === "blueprint" ? 3 : 1,
              pin: desktop,
              start: desktop ? pinStart : "top 85%",
              end: desktop ? "+=120%" : "bottom 35%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          });
          const sheet = plate.querySelector<HTMLElement>(".sheet")!;
          const range = sheet.querySelector("input")!;
          const wipe = { progress: 0 };
          const paint = () => {
            if (sheet.classList.contains("manual")) return;
            sheet.style.setProperty("--fraction", wipe.progress + "%");
            range.value = String(Math.round(wipe.progress));
          };
          paint();
          drawing
            .to(paths, {
              strokeDashoffset: 0,
              duration: 0.45,
              stagger: { amount: 0.18 },
              ease: "none",
            })
            .to(
              wipe,
              {
                progress: 100,
                onUpdate: paint,
                duration: 0.42,
                ease: "power2.inOut",
              },
              0.54,
            );
        });
        all(".manifesto h2,.manifesto p,.overview>div").forEach((el) =>
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 94%", once: true },
          }),
        );
        all(".inset img,.film").forEach((img) =>
          gsap.fromTo(
            img,
            { yPercent: -4 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement!,
                scrub: true,
                start: "top bottom",
                end: "bottom top",
              },
            },
          ),
        );
        all(".contact h2, footer .brand,.service,.contact label").forEach(
          (el) =>
            gsap.fromTo(
              el,
              { clipPath: "inset(100% 0% 0% 0%)", y: 20 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                y: 0,
                duration: 0.85,
                ease: "power3.out",
                scrollTrigger: { trigger: el, start: "top 98%", once: true },
              },
            ),
        );
        return () => {
          all(".sheet:not(.manual)").forEach((sheet) => {
            sheet.style.removeProperty("--fraction");
            sheet.querySelector("input")!.value = "100";
          });
          smooth.destroy();
          lenis = undefined;
        };
      },
    );
    media.add(
      "(min-width:960px) and (prefers-reduced-motion:no-preference)",
      () => {
        if (!track) return;
        const overflow = () => track.scrollWidth - track.clientWidth;
        pin = ScrollTrigger.create({
          trigger: ".exhibition",
          start: pinStart,
          end: () => "+=" + overflow(),
          pin: true,
          refreshPriority: 2,
          onUpdate: (self) => {
            track.scrollLeft = self.progress * overflow();
            frames.forEach((frame, i) => {
              const offset = Math.max(
                -1,
                Math.min(1, self.progress * (frames.length - 1) - i),
              );
              frame.style.setProperty("--drift", offset * 12 + "%");
              frame.style.setProperty("--cut", Math.abs(offset) * 34 + "%");
            });
          },
        });
        return () => {
          pin = undefined;
          track.scrollLeft = 0;
          frames.forEach((f) => {
            f.style.removeProperty("--cut");
            f.style.removeProperty("--drift");
          });
        };
      },
    );
    media.add(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
      () => {
        const cursor = query(".cursor")!;
        const x = gsap.quickTo(cursor, "x", { duration: 0.24 }),
          y = gsap.quickTo(cursor, "y", { duration: 0.24 });
        const hero = query(".depth");
        const title = query(".heroCopy h1");
        const titleX = title && gsap.quickTo(title, "x", { duration: 1.15 });
        const titleY = title && gsap.quickTo(title, "y", { duration: 1.15 });
        const photo = query(".studyPhoto");
        const tiltX =
          photo && gsap.quickTo(photo, "rotationX", { duration: 0.65 });
        const tiltY =
          photo && gsap.quickTo(photo, "rotationY", { duration: 0.65 });
        const flatten = () => {
          tiltX?.(0);
          tiltY?.(0);
        };
        function tilt(e: PointerEvent) {
          const box = photo!.getBoundingClientRect();
          tiltX?.((0.5 - (e.clientY - box.top) / box.height) * 8);
          tiltY?.(((e.clientX - box.left) / box.width - 0.5) * 10);
        }
        photo?.addEventListener("pointermove", tilt);
        photo?.addEventListener("pointerleave", flatten);
        const dx = hero && gsap.quickTo(hero, "x", { duration: 0.85 }),
          dy = hero && gsap.quickTo(hero, "y", { duration: 0.85 });
        let magnet: HTMLElement | null = null;
        function reset() {
          magnet?.style.removeProperty("translate");
          magnet = null;
          cursor.style.opacity = "0";
        }
        function follow(e: PointerEvent) {
          const t = e.target as HTMLElement;
          if (e.pointerType === "touch" || t.closest("textarea,input,select"))
            return reset();
          const btn = t.closest<HTMLElement>(".magnetic");
          if (btn !== magnet) reset();
          if (btn) {
            magnet = btn;
            const rect = btn.getBoundingClientRect();
            btn.style.translate =
              (e.clientX - rect.left - rect.width / 2) * 0.13 +
              "px " +
              (e.clientY - rect.top - rect.height / 2) * 0.15 +
              "px";
          }
          x(e.clientX);
          y(e.clientY);
          cursor.style.opacity = "1";
          cursor.classList.toggle("hover", !!t.closest("button,a"));
          if (t.closest(".hero")) {
            dx?.((0.5 - e.clientX / innerWidth) * 26);
            dy?.((0.5 - e.clientY / innerHeight) * 20);
            titleX?.((e.clientX / innerWidth - 0.5) * 13);
            titleY?.((e.clientY / innerHeight - 0.5) * 8);
          }
        }
        document.addEventListener("pointermove", follow);
        document.addEventListener("pointerleave", reset);
        window.addEventListener("scroll", reset);
        return () => {
          reset();
          document.removeEventListener("pointermove", follow);
          photo?.removeEventListener("pointermove", tilt);
          photo?.removeEventListener("pointerleave", flatten);
          document.removeEventListener("pointerleave", reset);
          window.removeEventListener("scroll", reset);
        };
      },
    );
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    const initialSection = document.getElementById(location.hash.slice(1));
    if (initialSection) initialSection.scrollIntoView({ behavior: "instant" });
    return () => {
      media.revert();
      controller.abort();
    };
  }, []);
  return <div className="cursor" aria-hidden="true" />;
}

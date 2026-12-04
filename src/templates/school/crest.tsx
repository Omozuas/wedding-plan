"use client";

import { useEffect, useState } from "react";
import { schoolDay, type SchoolDay } from "./school-day";
import { CountUp, Reveal, useCycle, useScrollY } from "./motion";

const NAVY = "#0b1f3a";
const NAVY_2 = "#12294a";
const GOLD = "#c9a45c";
const IVORY = "#f6f1e7";

/** Crest — heritage / prestige school template. Gate intro, gold line work, parallax. */
export function Crest({ day = schoolDay }: { day?: SchoolDay }) {
  const [gate, setGate] = useState<"closed" | "open" | "gone">("closed");
  const y = useScrollY();
  const quote = useCycle(day.testimonials.length, 5200);
  const hero = useCycle(3, 5000);
  const heroPhotos = [day.photos.campus, day.photos.library, day.photos.students];

  useEffect(() => {
    const open = window.setTimeout(() => setGate("open"), 900);
    const gone = window.setTimeout(() => setGate("gone"), 3200);
    return () => {
      window.clearTimeout(open);
      window.clearTimeout(gone);
    };
  }, []);

  return (
    <div className="overflow-x-clip text-[var(--c-ink)]" style={{ ["--c-ink" as string]: NAVY, background: IVORY }}>
      <style>{`
        .cr-gate-l, .cr-gate-r { position: fixed; top: 0; bottom: 0; width: 50.2%; z-index: 80;
          background: linear-gradient(180deg, ${NAVY}, #071429); transition: transform 1.9s cubic-bezier(0.77,0,0.18,1);
          border: 1px solid ${GOLD}55; }
        .cr-gate-l { left: 0; border-right: 2px solid ${GOLD}; } .cr-gate-r { right: 0; border-left: 2px solid ${GOLD}; }
        .cr-gate-open .cr-gate-l { transform: translateX(-102%); } .cr-gate-open .cr-gate-r { transform: translateX(102%); }
        .cr-crest-pop { animation: cr-pop 1.6s cubic-bezier(0.16,0.84,0.3,1) both; }
        @keyframes cr-pop { from { opacity: 0; transform: scale(0.6) rotate(-8deg); } to { opacity: 1; transform: none; } }
        .cr-line { stroke-dasharray: 600; stroke-dashoffset: 600; animation: cr-draw 2.4s ease 0.2s forwards; }
        @keyframes cr-draw { to { stroke-dashoffset: 0; } }
        .cr-rule { height: 1px; background: linear-gradient(90deg, transparent, ${GOLD}, transparent); transform-origin: center; animation: cr-rule 1.4s ease both; }
        @keyframes cr-rule { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        .cr-marquee { animation: cr-marquee 32s linear infinite; }
        @keyframes cr-marquee { to { transform: translateX(-50%); } }
        .cr-slide { opacity: 0; transition: opacity 1.4s ease, transform 7s ease; transform: scale(1.06); }
        .cr-slide.on { opacity: 1; transform: scale(1.14); }
        .cr-card { transition: transform 0.5s cubic-bezier(0.16,0.84,0.3,1), box-shadow 0.5s ease; }
        .cr-card:hover { transform: translateY(-10px); box-shadow: 0 30px 60px -20px rgba(11,31,58,0.45); }
        .cr-card .cr-bar { transform: scaleX(0); transform-origin: left; transition: transform 0.6s ease; }
        .cr-card:hover .cr-bar { transform: scaleX(1); }
        .cr-gal img { transition: transform 1.2s cubic-bezier(0.16,0.84,0.3,1), filter 0.6s ease; }
        .cr-gal:hover img { transform: scale(1.08); filter: saturate(1.15); }
        .cr-shine { position: relative; overflow: hidden; }
        .cr-shine::after { content: ""; position: absolute; inset: 0; background: linear-gradient(110deg, transparent 35%, rgba(255,255,255,0.35) 50%, transparent 65%); transform: translateX(-120%); animation: cr-shine 4.5s ease-in-out infinite; }
        @keyframes cr-shine { 60%, 100% { transform: translateX(120%); } }
        @media (prefers-reduced-motion: reduce) {
          .cr-gate-l, .cr-gate-r { display: none; } .cr-marquee, .cr-shine::after, .cr-line, .cr-rule, .cr-crest-pop { animation: none !important; }
          .cr-line { stroke-dashoffset: 0; }
        }
      `}</style>

      {/* Intro: the gates open */}
      {gate !== "gone" && (
        <div className={gate === "open" ? "cr-gate-open" : ""} aria-hidden>
          <div className="cr-gate-l" />
          <div className="cr-gate-r" />
          <div
            className="fixed inset-0 z-[90] grid place-items-center text-center transition-opacity duration-700"
            style={{ opacity: gate === "open" ? 0 : 1, pointerEvents: "none", color: IVORY }}
          >
            <div>
              <svg className="cr-crest-pop mx-auto" width="96" height="112" viewBox="0 0 96 112" fill="none">
                <path className="cr-line" d="M8 8h80v52c0 26-22 40-40 48C30 100 8 86 8 60V8Z" stroke={GOLD} strokeWidth="2" />
                <path className="cr-line" d="M48 28v44M30 46h36" stroke={GOLD} strokeWidth="2" />
              </svg>
              <p className="m-0 mt-6 font-[family-name:var(--font-serif)] text-4xl tracking-[0.12em]">{day.name}</p>
              <p className="m-0 mt-2 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.4em] uppercase" style={{ color: GOLD }}>
                Est. {day.founded}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Nav */}
      <header
        className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 transition-all duration-500 md:px-12"
        style={{
          background: y > 60 ? `${NAVY}f2` : "transparent",
          backdropFilter: y > 60 ? "blur(10px)" : "none",
          color: IVORY,
        }}
      >
        <p className="m-0 font-[family-name:var(--font-serif)] text-2xl tracking-[0.08em]">{day.short}</p>
        <nav className="hidden gap-8 font-[family-name:var(--font-ui)] text-[0.7rem] tracking-[0.24em] uppercase md:flex">
          {["About", "Programmes", "Campus", "Events", "Admissions"].map((l) => (
            <a key={l} href={`#cr-${l.toLowerCase()}`} className="no-underline opacity-80 transition hover:opacity-100" style={{ color: IVORY }}>
              {l}
            </a>
          ))}
        </nav>
        <a
          href="#cr-admissions"
          className="cr-shine px-5 py-2 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.24em] uppercase no-underline"
          style={{ background: GOLD, color: NAVY }}
        >
          Apply
        </a>
      </header>

      {/* Hero */}
      <section className="relative grid min-h-[100dvh] place-items-center overflow-hidden text-center" style={{ background: NAVY, color: IVORY }}>
        {heroPhotos.map((p, i) => (
          <img
            key={p.src}
            src={p.src}
            alt={p.alt}
            className={`cr-slide absolute inset-0 size-full object-cover ${i === hero ? "on" : ""}`}
            style={{ objectPosition: p.focus, translate: `0 ${Math.min(y, 800) * 0.25}px` }}
          />
        ))}
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${NAVY}cc, ${NAVY}66 45%, ${NAVY}f0)` }} />
        <div className="relative z-10 px-6" style={{ transform: `translateY(${Math.min(y, 600) * -0.12}px)` }}>
          <p className="m-0 font-[family-name:var(--font-ui)] text-[0.7rem] tracking-[0.5em] uppercase" style={{ color: GOLD }}>
            {day.location}
          </p>
          <h1 className="m-0 mt-5 font-[family-name:var(--font-serif)] text-[clamp(3rem,10vw,8rem)] leading-[0.92] font-medium">
            {day.name}
          </h1>
          <div className="cr-rule mx-auto mt-6 w-48" />
          <p className="m-0 mt-6 font-[family-name:var(--font-serif)] text-[clamp(1.3rem,3vw,2rem)] italic">{day.motto}</p>
          <a
            href="#cr-about"
            className="cr-shine mt-10 inline-block px-9 py-4 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.3em] uppercase no-underline"
            style={{ background: GOLD, color: NAVY }}
          >
            Discover the school
          </a>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[0.6rem] tracking-[0.4em] uppercase opacity-70">Scroll ↓</div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden py-4" style={{ background: GOLD, color: NAVY }}>
        <p className="cr-marquee m-0 flex w-max gap-12 font-[family-name:var(--font-serif)] text-2xl whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex gap-12">
              {Array.from({ length: 6 }).map((__, j) => (
                <span key={j}>{day.motto} ✦ Est. {day.founded} ✦ {day.name} ✦</span>
              ))}
            </span>
          ))}
        </p>
      </div>

      {/* About */}
      <section id="cr-about" className="grid items-center gap-14 px-6 py-24 md:grid-cols-2 md:px-16">
        <Reveal from="left" className="relative mx-auto w-full max-w-md">
          <img src={day.photos.students.src} alt={day.photos.students.alt} className="aspect-[3/4] w-full object-cover" style={{ boxShadow: `18px 18px 0 ${GOLD}` }} />
          <img
            src={day.photos.lab.src}
            alt={day.photos.lab.alt}
            className="absolute -right-6 -bottom-10 hidden w-1/2 border-8 object-cover md:block"
            style={{ borderColor: IVORY, aspectRatio: "4/3" }}
          />
        </Reveal>
        <Reveal from="right">
          <p className="m-0 font-[family-name:var(--font-ui)] text-[0.7rem] tracking-[0.4em] uppercase" style={{ color: "#8a6a28" }}>
            Our story
          </p>
          <h2 className="m-0 mt-4 font-[family-name:var(--font-serif)] text-[clamp(2.4rem,5vw,4rem)] leading-[1.02]">
            A tradition of <em style={{ color: "#8a6a28" }}>excellence</em>, a future of promise.
          </h2>
          <p className="m-0 mt-6 max-w-xl text-lg leading-relaxed opacity-80">{day.intro}</p>
          <p className="m-0 mt-4 max-w-xl text-lg leading-relaxed opacity-80">{day.tagline}</p>
        </Reveal>
      </section>

      {/* Stats */}
      <section className="px-6 py-20 md:px-16" style={{ background: NAVY, color: IVORY }}>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-10 text-center md:grid-cols-4">
          {day.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.12} from="zoom">
              <p className="m-0 font-[family-name:var(--font-serif)] text-[clamp(2.8rem,7vw,5rem)] leading-none" style={{ color: GOLD }}>
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.3em] uppercase opacity-80">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Programmes */}
      <section id="cr-programmes" className="px-6 py-24 md:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="m-0 font-[family-name:var(--font-ui)] text-[0.7rem] tracking-[0.4em] uppercase" style={{ color: "#8a6a28" }}>Programmes</p>
          <h2 className="m-0 mt-4 font-[family-name:var(--font-serif)] text-[clamp(2.4rem,5vw,4rem)]">Every stage, beautifully guided</h2>
        </Reveal>
        <div className="mx-auto mt-14 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {day.programmes.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <article className="cr-card h-full border bg-white p-8" style={{ borderColor: `${NAVY}22` }}>
                <p className="m-0 text-3xl" style={{ color: GOLD }}>{p.icon}</p>
                <h3 className="m-0 mt-5 font-[family-name:var(--font-serif)] text-3xl">{p.title}</h3>
                <p className="m-0 mt-1 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.24em] uppercase" style={{ color: "#8a6a28" }}>{p.range}</p>
                <p className="m-0 mt-4 leading-relaxed opacity-75">{p.text}</p>
                <div className="cr-bar mt-6 h-0.5 w-full" style={{ background: GOLD }} />
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Campus gallery */}
      <section id="cr-campus" className="px-4 pb-24 md:px-12">
        <Reveal className="mb-10 text-center">
          <h2 className="m-0 font-[family-name:var(--font-serif)] text-[clamp(2.4rem,5vw,4rem)]">Life on campus</h2>
        </Reveal>
        <div className="mx-auto grid max-w-6xl auto-rows-[14rem] grid-cols-2 gap-3 md:auto-rows-[18rem] md:grid-cols-4">
          {[
            { p: day.photos.campus, c: "col-span-2 row-span-1 md:col-span-2 md:row-span-2" },
            { p: day.photos.art, c: "" },
            { p: day.photos.sports, c: "" },
            { p: day.photos.library, c: "col-span-2 md:col-span-2" },
          ].map(({ p, c }, i) => (
            <Reveal key={p.src} delay={i * 0.08} from="zoom" className={c}>
              <figure className="cr-gal relative m-0 size-full overflow-hidden">
                <img src={p.src} alt={p.alt} className="size-full object-cover" style={{ objectPosition: p.focus }} />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-sm" style={{ background: `linear-gradient(transparent, ${NAVY}dd)`, color: IVORY }}>
                  {p.alt}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Events */}
      <section id="cr-events" className="px-6 py-24 md:px-16" style={{ background: NAVY_2, color: IVORY }}>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="m-0 font-[family-name:var(--font-ui)] text-[0.7rem] tracking-[0.4em] uppercase" style={{ color: GOLD }}>The calendar</p>
          <h2 className="m-0 mt-4 font-[family-name:var(--font-serif)] text-[clamp(2.4rem,5vw,4rem)]">Coming up</h2>
        </Reveal>
        <ul className="mx-auto mt-12 grid max-w-3xl list-none gap-4 p-0">
          {day.events.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.1} from={i % 2 ? "right" : "left"}>
              <li className="flex items-center gap-6 border p-5 transition hover:translate-x-2" style={{ borderColor: `${GOLD}55` }}>
                <div className="grid size-16 shrink-0 place-items-center text-center" style={{ background: GOLD, color: NAVY }}>
                  <span className="font-[family-name:var(--font-serif)] text-2xl leading-none">{e.day}</span>
                  <span className="text-[0.6rem] tracking-[0.2em] uppercase">{e.month}</span>
                </div>
                <div>
                  <p className="m-0 font-[family-name:var(--font-serif)] text-2xl">{e.title}</p>
                  <p className="m-0 mt-1 text-sm opacity-70">{e.time}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Testimonials */}
      <section className="relative px-6 py-28 text-center md:px-16">
        <p className="m-0 font-[family-name:var(--font-serif)] text-7xl leading-none" style={{ color: GOLD }}>“</p>
        <div className="relative mx-auto mt-2 min-h-[11rem] max-w-3xl">
          {day.testimonials.map((t, i) => (
            <figure
              key={t.name}
              className="absolute inset-0 m-0 transition-all duration-1000"
              style={{ opacity: i === quote ? 1 : 0, transform: i === quote ? "none" : "translateY(16px)" }}
            >
              <blockquote className="m-0 font-[family-name:var(--font-serif)] text-[clamp(1.6rem,3.4vw,2.6rem)] italic leading-snug">{t.quote}</blockquote>
              <figcaption className="mt-6 font-[family-name:var(--font-ui)] text-[0.7rem] tracking-[0.26em] uppercase" style={{ color: "#8a6a28" }}>
                {t.name} · {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Staff */}
      <section className="px-6 pb-24 md:px-16">
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {day.staff.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.1}>
              <div className="text-center">
                <div className="mx-auto grid size-28 place-items-center rounded-full font-[family-name:var(--font-serif)] text-3xl" style={{ background: NAVY, color: GOLD, boxShadow: `0 0 0 4px ${IVORY}, 0 0 0 5px ${GOLD}` }}>
                  {s.name.split(" ").slice(-2).map((w) => w[0]).join("")}
                </div>
                <p className="m-0 mt-5 font-[family-name:var(--font-serif)] text-2xl">{s.name}</p>
                <p className="m-0 mt-1 text-sm opacity-70">{s.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Admissions */}
      <section id="cr-admissions" className="relative overflow-hidden px-6 py-28 text-center" style={{ color: IVORY }}>
        <img src={day.photos.campus.src} alt="" className="absolute inset-0 size-full object-cover" style={{ translate: `0 ${(y % 1000) * -0.03}px` }} />
        <div className="absolute inset-0" style={{ background: `${NAVY}e6` }} />
        <Reveal className="relative">
          <h2 className="m-0 font-[family-name:var(--font-serif)] text-[clamp(2.6rem,6vw,5rem)] leading-[0.98]">Join the {day.short} family</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg opacity-85">Admissions are open. Book a private tour and meet the people who will shape your child&apos;s future.</p>
          <a href={`mailto:${day.email}`} className="cr-shine mt-9 inline-block px-10 py-4 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.3em] uppercase no-underline" style={{ background: GOLD, color: NAVY }}>
            Book a tour
          </a>
        </Reveal>
      </section>

      <footer className="px-6 py-10 text-center text-sm" style={{ background: "#071429", color: `${IVORY}bb` }}>
        <p className="m-0 font-[family-name:var(--font-serif)] text-2xl" style={{ color: GOLD }}>{day.name}</p>
        <p className="m-0 mt-2">{day.location} · {day.phone} · {day.email}</p>
      </footer>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { schoolDay, type SchoolDay } from "./school-day";
import { CountUp, Reveal, useCurrentYear, useCycle, useScrollY } from "./motion";

const NAVY = "#0b1f3a";
const NAVY_2 = "#12294a";
const GOLD = "#c9a45c";
const GOLD_DEEP = "#8a6a28";
const IVORY = "#f6f1e7";
const LINE = "#0b1f3a22";

/** True once the element scrolls into view (fires once). */
function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setOn(true));
      return () => cancelAnimationFrame(id);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setOn(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, on };
}

/** A gold rule that draws itself across when its section comes into view. */
function DrawRule({ className = "", vertical = false }: { className?: string; vertical?: boolean }) {
  const { ref, on } = useInView<HTMLDivElement>(0.5);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        background: `linear-gradient(${vertical ? "180deg" : "90deg"}, transparent, ${GOLD}, transparent)`,
        transformOrigin: vertical ? "top" : "left",
        transform: on ? "scale(1)" : vertical ? "scaleY(0)" : "scaleX(0)",
        transition: "transform 1.6s cubic-bezier(0.16,0.84,0.3,1)",
      }}
    />
  );
}

/** Section heading with eyebrow, title and a drawn gold rule. */
function Head({
  eyebrow,
  title,
  light = false,
  align = "left",
  max = "max-w-3xl",
}: {
  eyebrow: string;
  title: ReactNode;
  light?: boolean;
  align?: "left" | "center";
  max?: string;
}) {
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} ${max}`}>
      <p className="m-0 font-[family-name:var(--font-ui)] text-[0.7rem] tracking-[0.4em] uppercase" style={{ color: light ? GOLD : GOLD_DEEP }}>
        {eyebrow}
      </p>
      <h2 className={`m-0 mt-4 font-[family-name:var(--font-serif)] text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] ${light ? "text-white" : ""}`}>
        {title}
      </h2>
      <DrawRule className={`mt-6 h-px w-24 ${align === "center" ? "mx-auto" : ""}`} />
    </Reveal>
  );
}

/** Crest — heritage / prestige school template. Gate intro, gold line work, parallax and drawn rules. */
export function Crest({ day = schoolDay }: { day?: SchoolDay }) {
  const [gate, setGate] = useState<"closed" | "open" | "gone">("closed");
  const [faq, setFaq] = useState<number | null>(0);
  const [sent, setSent] = useState("");
  const y = useScrollY();
  const year = useCurrentYear();
  const quote = useCycle(day.testimonials.length, 5200);
  const hero = useCycle(3, 5000);
  const heroPhotos = [day.photos.campus, day.photos.library, day.photos.students];
  const pageMax = typeof document === "undefined" ? 1 : Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.min(1, y / pageMax);

  useEffect(() => {
    const open = window.setTimeout(() => setGate("open"), 900);
    const gone = window.setTimeout(() => setGate("gone"), 3200);
    return () => {
      window.clearTimeout(open);
      window.clearTimeout(gone);
    };
  }, []);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(String(new FormData(e.currentTarget).get("parent") || "").trim() || "there");
  }

  return (
    <div className="overflow-x-clip text-[var(--c-ink)]" style={{ ["--c-ink" as string]: NAVY, background: IVORY }}>
      <style>{`
        .cr-gate-l, .cr-gate-r { position: fixed; top: 0; bottom: 0; width: 50.2%; z-index: 80;
          background: linear-gradient(180deg, ${NAVY}, #071429); transition: transform 1.9s cubic-bezier(0.77,0,0.18,1); }
        .cr-gate-l { left: 0; border-right: 2px solid ${GOLD}; } .cr-gate-r { right: 0; border-left: 2px solid ${GOLD}; }
        .cr-gate-open .cr-gate-l { transform: translateX(-102%); } .cr-gate-open .cr-gate-r { transform: translateX(102%); }
        .cr-crest-pop { animation: cr-pop 1.6s cubic-bezier(0.16,0.84,0.3,1) both; }
        @keyframes cr-pop { from { opacity: 0; transform: scale(0.6) rotate(-8deg); } to { opacity: 1; transform: none; } }
        .cr-line { stroke-dasharray: 600; stroke-dashoffset: 600; animation: cr-draw 2.4s ease 0.2s forwards; }
        @keyframes cr-draw { to { stroke-dashoffset: 0; } }
        .cr-rule { height: 1px; background: linear-gradient(90deg, transparent, ${GOLD}, transparent); transform-origin: center; animation: cr-rule 1.4s ease both; }
        @keyframes cr-rule { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        .cr-marquee { animation: cr-marquee 32s linear infinite; } .cr-marquee-slow { animation: cr-marquee 48s linear infinite; }
        @keyframes cr-marquee { to { transform: translateX(-50%); } }
        .cr-slide { opacity: 0; transition: opacity 1.4s ease, transform 7s ease; transform: scale(1.06); }
        .cr-slide.on { opacity: 1; transform: scale(1.14); }
        .cr-card { transition: transform 0.5s cubic-bezier(0.16,0.84,0.3,1), box-shadow 0.5s ease, border-color 0.5s ease; }
        .cr-card:hover { transform: translateY(-10px); box-shadow: 0 30px 60px -20px rgba(11,31,58,0.45); border-color: ${GOLD}; }
        .cr-card .cr-bar { transform: scaleX(0); transform-origin: left; transition: transform 0.6s ease; }
        .cr-card:hover .cr-bar { transform: scaleX(1); }
        .cr-icon { display: grid; place-items: center; transition: transform 0.9s cubic-bezier(0.16,0.84,0.3,1), background 0.5s ease, color 0.5s ease; }
        .cr-card:hover .cr-icon { transform: rotate(360deg); background: ${NAVY}; color: ${GOLD}; }
        .cr-gal img { transition: transform 1.2s cubic-bezier(0.16,0.84,0.3,1), filter 0.6s ease; }
        .cr-gal:hover img { transform: scale(1.08); filter: saturate(1.15); }
        .cr-shine { position: relative; overflow: hidden; }
        .cr-shine::after { content: ""; position: absolute; inset: 0; background: linear-gradient(110deg, transparent 35%, rgba(255,255,255,0.35) 50%, transparent 65%); transform: translateX(-120%); animation: cr-shine 4.5s ease-in-out infinite; }
        @keyframes cr-shine { 60%, 100% { transform: translateX(120%); } }
        .cr-faq { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.5s cubic-bezier(0.16,0.84,0.3,1); } .cr-faq.open { grid-template-rows: 1fr; } .cr-faq > div { overflow: hidden; }
        .cr-plus { transition: transform 0.4s ease; } .cr-plus.open { transform: rotate(45deg); }
        .cr-link { position: relative; } .cr-link::after { content: ""; position: absolute; left: 0; bottom: -4px; height: 1px; width: 100%; background: currentColor; transform: scaleX(0); transform-origin: right; transition: transform 0.5s ease; }
        .cr-link:hover::after { transform: scaleX(1); transform-origin: left; }
        .cr-input { background: transparent; border: 0; border-bottom: 1px solid ${GOLD}88; color: inherit; padding: 0.75rem 0; outline: none; transition: border-color 0.3s ease; }
        .cr-input:focus { border-bottom-color: ${GOLD}; }
        .cr-pulse { animation: cr-pulse 2.6s ease-in-out infinite; } @keyframes cr-pulse { 50% { box-shadow: 0 0 0 16px transparent; } }
        .cr-spin { animation: cr-spin 40s linear infinite; } @keyframes cr-spin { to { transform: rotate(360deg); } }
        .cr-float { animation: cr-float 7s ease-in-out infinite; } @keyframes cr-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
        @media (prefers-reduced-motion: reduce) {
          .cr-gate-l, .cr-gate-r { display: none; }
          .cr-marquee, .cr-marquee-slow, .cr-shine::after, .cr-line, .cr-rule, .cr-crest-pop, .cr-pulse, .cr-spin, .cr-float { animation: none !important; }
          .cr-line { stroke-dashoffset: 0; }
        }
      `}</style>

      {/* Scroll progress */}
      <div className="fixed inset-x-0 top-0 z-[60] h-[3px]" style={{ background: "transparent" }} aria-hidden>
        <div className="h-full" style={{ width: `${progress * 100}%`, background: `linear-gradient(90deg, ${GOLD_DEEP}, ${GOLD})` }} />
      </div>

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
        className="fixed inset-x-0 top-[3px] z-50 flex items-center justify-between px-5 py-4 transition-all duration-500 md:px-12"
        style={{
          background: y > 60 ? `${NAVY}f2` : "transparent",
          backdropFilter: y > 60 ? "blur(10px)" : "none",
          color: IVORY,
        }}
      >
        <p className="m-0 font-[family-name:var(--font-serif)] text-2xl tracking-[0.08em]">{day.short}</p>
        <nav className="hidden gap-8 font-[family-name:var(--font-ui)] text-[0.7rem] tracking-[0.24em] uppercase md:flex">
          {[["About", "cr-about"], ["Programmes", "cr-programmes"], ["Campus", "cr-campus"], ["News", "cr-news"], ["Admissions", "cr-admissions"]].map(([l, id]) => (
            <a key={id} href={`#${id}`} className="cr-link no-underline opacity-80 transition hover:opacity-100" style={{ color: IVORY }}>
              {l}
            </a>
          ))}
        </nav>
        <a href="#cr-admissions" className="cr-shine px-5 py-2 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.24em] uppercase no-underline" style={{ background: GOLD, color: NAVY }}>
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
        <svg className="cr-spin pointer-events-none absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 opacity-20 md:block" width="640" height="640" viewBox="0 0 100 100" fill="none" aria-hidden>
          <circle cx="50" cy="50" r="48" stroke={GOLD} strokeWidth="0.2" strokeDasharray="1 2" />
          <circle cx="50" cy="50" r="38" stroke={GOLD} strokeWidth="0.15" />
        </svg>
        <div className="relative z-10 px-6" style={{ transform: `translateY(${Math.min(y, 600) * -0.12}px)`, opacity: Math.max(0, 1 - y / 700) }}>
          <p className="m-0 font-[family-name:var(--font-ui)] text-[0.7rem] tracking-[0.5em] uppercase" style={{ color: GOLD }}>
            {day.location}
          </p>
          <h1 className="m-0 mt-5 font-[family-name:var(--font-serif)] text-[clamp(3rem,10vw,8rem)] leading-[0.92] font-medium">
            {day.name}
          </h1>
          <div className="cr-rule mx-auto mt-6 w-48" />
          <p className="m-0 mt-6 font-[family-name:var(--font-serif)] text-[clamp(1.3rem,3vw,2rem)] italic">{day.motto}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href="#cr-about" className="cr-shine inline-block px-9 py-4 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.3em] uppercase no-underline" style={{ background: GOLD, color: NAVY }}>
              Discover the school
            </a>
            <a href="#cr-admissions" className="inline-block border px-9 py-4 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.3em] uppercase no-underline transition hover:bg-white/10" style={{ borderColor: `${GOLD}88`, color: IVORY }}>
              Book a tour
            </a>
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[0.6rem] tracking-[0.4em] uppercase opacity-70">
          <span className="cr-float inline-block">Scroll ↓</span>
        </div>
      </section>

      {/* Quick facts */}
      <section className="grid grid-cols-1 divide-y md:grid-cols-3 md:divide-x md:divide-y-0" style={{ background: NAVY_2, color: IVORY, borderColor: `${GOLD}33` }}>
        {[
          ["Location", day.address],
          ["Office hours", day.hours],
          ["Admissions", `${day.phone} · ${day.email}`],
        ].map(([k, v], i) => (
          <Reveal key={k} delay={i * 0.1} className="px-8 py-7 text-center" from="up">
            <p className="m-0 font-[family-name:var(--font-ui)] text-[0.65rem] tracking-[0.34em] uppercase" style={{ color: GOLD }}>{k}</p>
            <p className="m-0 mt-2 font-[family-name:var(--font-serif)] text-lg">{v}</p>
          </Reveal>
        ))}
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

      {/* Accreditations */}
      <section className="overflow-hidden py-7" style={{ background: IVORY, borderBottom: `1px solid ${LINE}` }}>
        <p className="cr-marquee-slow m-0 flex w-max gap-16 font-[family-name:var(--font-serif)] text-xl italic whitespace-nowrap opacity-70">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex gap-16">
              {Array.from({ length: 3 }).map((__, j) => day.accreditations.map((a) => <span key={`${j}-${a}`}>{a} <span style={{ color: GOLD }}>◆</span></span>))}
            </span>
          ))}
        </p>
      </section>

      {/* About */}
      <section id="cr-about" className="grid items-center gap-14 px-6 py-24 md:grid-cols-2 md:px-16">
        <Reveal from="left" className="relative mx-auto w-full max-w-md">
          <img src={day.photos.students.src} alt={day.photos.students.alt} className="aspect-[3/4] w-full object-cover" style={{ boxShadow: `18px 18px 0 ${GOLD}` }} />
          <img
            src={day.photos.lab.src}
            alt={day.photos.lab.alt}
            className="cr-float absolute -right-6 -bottom-10 hidden w-1/2 border-8 object-cover md:block"
            style={{ borderColor: IVORY, aspectRatio: "4/3" }}
          />
        </Reveal>
        <Reveal from="right">
          <p className="m-0 font-[family-name:var(--font-ui)] text-[0.7rem] tracking-[0.4em] uppercase" style={{ color: GOLD_DEEP }}>
            Our story
          </p>
          <h2 className="m-0 mt-4 font-[family-name:var(--font-serif)] text-[clamp(2.4rem,5vw,4rem)] leading-[1.02]">
            A tradition of <em style={{ color: GOLD_DEEP }}>excellence</em>, a future of promise.
          </h2>
          <p className="m-0 mt-6 max-w-xl text-lg leading-relaxed opacity-80">{day.intro}</p>
          <p className="m-0 mt-4 max-w-xl text-lg leading-relaxed opacity-80">{day.tagline}</p>
          <ul className="m-0 mt-7 grid list-none gap-3 p-0 sm:grid-cols-2">
            {["Cambridge & Nigerian curricula", "Average class of 18", "Qualified, mentoring teachers", "Gated, secure campus"].map((t, i) => (
              <Reveal key={t} delay={0.2 + i * 0.08} from="left">
                <li className="flex items-center gap-3 text-sm">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full text-xs" style={{ background: GOLD, color: NAVY }}>✓</span>
                  {t}
                </li>
              </Reveal>
            ))}
          </ul>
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

      {/* Why Crest */}
      <section className="px-6 py-24 md:px-16">
        <div className="mx-auto max-w-6xl">
          <Head eyebrow="Why Crest" title={<>Everything a great school should <em style={{ color: GOLD_DEEP }}>offer</em></>} max="max-w-2xl" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {day.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.1}>
                <article className="cr-card h-full border bg-white p-8" style={{ borderColor: LINE }}>
                  <span className="cr-icon size-12 rounded-full border text-lg" style={{ borderColor: GOLD, color: GOLD_DEEP }}>{f.icon}</span>
                  <h3 className="m-0 mt-6 font-[family-name:var(--font-serif)] text-2xl">{f.title}</h3>
                  <p className="m-0 mt-3 leading-relaxed opacity-75">{f.text}</p>
                  <div className="cr-bar mt-6 h-0.5 w-full" style={{ background: GOLD }} />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section id="cr-programmes" className="px-6 py-24 md:px-16" style={{ background: "#fff" }}>
        <div className="mx-auto max-w-6xl">
          <Head eyebrow="Programmes" title="Every stage, beautifully guided" align="center" />
          <div className="mx-auto mt-14 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {day.programmes.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <article className="cr-card flex h-full flex-col border p-8" style={{ borderColor: LINE, background: IVORY }}>
                  <p className="m-0 text-3xl" style={{ color: GOLD }}>{p.icon}</p>
                  <h3 className="m-0 mt-5 font-[family-name:var(--font-serif)] text-3xl">{p.title}</h3>
                  <p className="m-0 mt-1 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.24em] uppercase" style={{ color: GOLD_DEEP }}>{p.range}</p>
                  <p className="m-0 mt-4 leading-relaxed opacity-75">{p.text}</p>
                  <p className="m-0 mt-auto pt-6 text-sm">
                    From <span className="font-semibold">{day.fees[i].fee}</span> <span className="opacity-60">{day.fees[i].note}</span>
                  </p>
                  <div className="cr-bar mt-4 h-0.5 w-full" style={{ background: GOLD }} />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Campus & facilities */}
      <section id="cr-campus" className="px-4 pb-24 pt-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <Head eyebrow="Campus" title="Life and learning, on one site" />
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl auto-rows-[14rem] grid-cols-2 gap-3 md:auto-rows-[18rem] md:grid-cols-4">
          {[
            { p: day.photos.campus, c: "col-span-2 md:col-span-2 md:row-span-2", t: day.facilities[0].title, d: day.facilities[0].text },
            { p: day.photos.art, c: "", t: day.facilities[3].title, d: day.facilities[3].text },
            { p: day.photos.sports, c: "", t: day.facilities[2].title, d: day.facilities[2].text },
            { p: day.photos.library, c: "col-span-2", t: day.facilities[1].title, d: day.facilities[1].text },
          ].map(({ p, c, t, d }, i) => (
            <Reveal key={t} delay={i * 0.08} from="zoom" className={c}>
              <figure className="cr-gal relative m-0 size-full overflow-hidden">
                <img src={p.src} alt={p.alt} className="size-full object-cover" style={{ objectPosition: p.focus }} />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-sm" style={{ background: `linear-gradient(transparent, ${NAVY}ee)`, color: IVORY }}>
                  <span className="block font-[family-name:var(--font-serif)] text-xl">{t}</span>
                  <span className="mt-1 block opacity-80">{d}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <Reveal className="mx-auto mt-10 flex max-w-6xl flex-wrap justify-center gap-3">
          {day.clubs.map((c) => (
            <span key={c} className="border px-4 py-2 font-[family-name:var(--font-ui)] text-xs tracking-[0.16em] uppercase transition hover:-translate-y-0.5 hover:bg-white" style={{ borderColor: GOLD, color: NAVY }}>
              {c}
            </span>
          ))}
        </Reveal>
      </section>

      {/* A day at school */}
      <section className="px-6 py-24 md:px-16" style={{ background: NAVY, color: IVORY }}>
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Head eyebrow="A day at Crest" title="Structured, balanced, unhurried" light max="max-w-md" />
            <p className="m-0 mt-6 max-w-md text-lg leading-relaxed opacity-80">{day.hours}. Breakfast club and after-school care are available for every stage.</p>
            <Reveal className="mt-8">
              <img src={day.photos.library.src} alt={day.photos.library.alt} className="aspect-[4/3] w-full object-cover" style={{ outline: `1px solid ${GOLD}`, outlineOffset: "10px" }} />
            </Reveal>
          </div>
          <ol className="relative m-0 list-none p-0">
            <DrawRule vertical className="absolute top-0 bottom-0 left-[1.2rem] w-px" />
            {day.timetable.map((t, i) => (
              <Reveal key={t.time} delay={i * 0.08} from="right">
                <li className="relative flex items-center gap-6 py-5">
                  <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border font-[family-name:var(--font-serif)] text-sm" style={{ borderColor: GOLD, background: NAVY, color: GOLD }}>
                    {i + 1}
                  </span>
                  <span className="w-16 font-[family-name:var(--font-serif)] text-xl" style={{ color: GOLD }}>{t.time}</span>
                  <span className="text-lg">{t.title}</span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Events */}
      <section id="cr-events" className="px-6 py-24 md:px-16" style={{ background: IVORY }}>
        <div className="mx-auto max-w-3xl">
          <Head eyebrow="The calendar" title="Coming up" align="center" />
        </div>
        <ul className="mx-auto mt-12 grid max-w-3xl list-none gap-4 p-0">
          {day.events.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.1} from={i % 2 ? "right" : "left"}>
              <li className="cr-card flex items-center gap-6 border bg-white p-5" style={{ borderColor: `${GOLD}66` }}>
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

      {/* News */}
      <section id="cr-news" className="px-6 py-24 md:px-16">
        <div className="mx-auto max-w-6xl">
          <Head eyebrow="News" title="From the Crest community" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {day.news.map((n, i) => (
              <Reveal key={n.title} delay={i * 0.1}>
                <article className="cr-card h-full border bg-white p-8" style={{ borderColor: LINE }}>
                  <p className="m-0 flex items-center justify-between font-[family-name:var(--font-ui)] text-[0.66rem] tracking-[0.24em] uppercase" style={{ color: GOLD_DEEP }}>
                    <span>{n.tag}</span>
                    <span className="opacity-60">{n.date}</span>
                  </p>
                  <h3 className="m-0 mt-5 font-[family-name:var(--font-serif)] text-2xl leading-snug">{n.title}</h3>
                  <p className="m-0 mt-3 leading-relaxed opacity-75">{n.text}</p>
                  <div className="cr-bar mt-6 h-0.5 w-full" style={{ background: GOLD }} />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative px-6 py-28 text-center md:px-16" style={{ background: NAVY, color: IVORY }}>
        <p className="m-0 font-[family-name:var(--font-serif)] text-7xl leading-none" style={{ color: GOLD }}>“</p>
        <div className="relative mx-auto mt-2 min-h-[11rem] max-w-3xl">
          {day.testimonials.map((t, i) => (
            <figure
              key={t.name}
              className="absolute inset-0 m-0 transition-all duration-1000"
              style={{ opacity: i === quote ? 1 : 0, transform: i === quote ? "none" : "translateY(16px)" }}
            >
              <blockquote className="m-0 font-[family-name:var(--font-serif)] text-[clamp(1.6rem,3.4vw,2.6rem)] italic leading-snug">{t.quote}</blockquote>
              <figcaption className="mt-6 font-[family-name:var(--font-ui)] text-[0.7rem] tracking-[0.26em] uppercase" style={{ color: GOLD }}>
                {t.name} · {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-8 flex justify-center gap-2">
          {day.testimonials.map((t, i) => (
            <span key={t.name} className="h-px transition-all duration-500" style={{ width: i === quote ? 40 : 14, background: i === quote ? GOLD : "#ffffff44" }} />
          ))}
        </div>
      </section>

      {/* Staff */}
      <section className="px-6 py-24 md:px-16">
        <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {day.staff.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.1}>
              <div className="cr-card text-center">
                <div className="cr-pulse mx-auto grid size-28 place-items-center rounded-full font-[family-name:var(--font-serif)] text-3xl" style={{ background: NAVY, color: GOLD, boxShadow: `0 0 0 4px ${IVORY}, 0 0 0 5px ${GOLD}` }}>
                  {s.name.split(" ").slice(-2).map((w) => w[0]).join("")}
                </div>
                <p className="m-0 mt-5 font-[family-name:var(--font-serif)] text-2xl">{s.name}</p>
                <p className="m-0 mt-1 text-sm opacity-70">{s.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Admissions steps + fees */}
      <section id="cr-admissions" className="px-6 py-24 md:px-16" style={{ background: "#fff" }}>
        <div className="mx-auto max-w-6xl">
          <Head eyebrow="Admissions" title="Four steps to join the Crest family" align="center" />
          <div className="relative mt-16 grid gap-8 md:grid-cols-4">
            <DrawRule className="absolute top-6 right-[12%] left-[12%] hidden h-px md:block" />
            {day.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.12} from="zoom">
                <div className="relative text-center">
                  <span className="relative mx-auto grid size-12 place-items-center rounded-full font-[family-name:var(--font-serif)] text-lg" style={{ background: GOLD, color: NAVY }}>{i + 1}</span>
                  <h3 className="m-0 mt-5 font-[family-name:var(--font-serif)] text-2xl">{s.title}</h3>
                  <p className="m-0 mt-2 text-sm leading-relaxed opacity-75">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 grid gap-12 md:grid-cols-2">
            <Reveal from="left">
              <h3 className="m-0 font-[family-name:var(--font-serif)] text-3xl">Indicative fees</h3>
              <div className="mt-6 divide-y" style={{ borderColor: LINE }}>
                {day.fees.map((f) => (
                  <div key={f.stage} className="flex items-center justify-between py-5">
                    <span>
                      <span className="block font-[family-name:var(--font-serif)] text-xl">{f.stage}</span>
                      <span className="text-xs opacity-60">{f.range}</span>
                    </span>
                    <span className="text-right">
                      <span className="block font-[family-name:var(--font-serif)] text-xl" style={{ color: GOLD_DEEP }}>{f.fee}</span>
                      <span className="text-xs opacity-60">{f.note}</span>
                    </span>
                  </div>
                ))}
              </div>
              <p className="m-0 mt-3 text-xs opacity-60">Sample figures. Sibling discounts and scholarships available.</p>
            </Reveal>

            <Reveal from="right">
              <form onSubmit={submit} className="grid gap-6 p-8" style={{ background: IVORY, border: `1px solid ${GOLD}` }}>
                <h3 className="m-0 font-[family-name:var(--font-serif)] text-3xl">Request a tour</h3>
                {sent ? (
                  <p className="m-0 text-lg leading-relaxed">Thank you, {sent}. Our admissions office will be in touch within one working day.</p>
                ) : (
                  <>
                    <label className="grid gap-1 font-[family-name:var(--font-ui)] text-xs tracking-[0.2em] uppercase opacity-70">
                      Parent / guardian
                      <input name="parent" required className="cr-input font-[family-name:var(--font-serif)] text-lg normal-case" />
                    </label>
                    <label className="grid gap-1 font-[family-name:var(--font-ui)] text-xs tracking-[0.2em] uppercase opacity-70">
                      Email
                      <input name="email" type="email" required className="cr-input font-[family-name:var(--font-serif)] text-lg normal-case" />
                    </label>
                    <label className="grid gap-1 font-[family-name:var(--font-ui)] text-xs tracking-[0.2em] uppercase opacity-70">
                      Stage of interest
                      <select name="stage" defaultValue="" className="cr-input font-[family-name:var(--font-serif)] text-lg normal-case">
                        <option value="" disabled>Choose a stage</option>
                        {day.programmes.map((p) => <option key={p.title} value={p.title} style={{ color: NAVY }}>{p.title} · {p.range}</option>)}
                      </select>
                    </label>
                    <button type="submit" className="cr-shine mt-2 justify-self-start px-9 py-4 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.3em] uppercase" style={{ background: NAVY, color: IVORY }}>
                      Request a tour
                    </button>
                  </>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-24 md:px-16" style={{ background: IVORY }}>
        <div className="mx-auto max-w-3xl">
          <Head eyebrow="FAQ" title="Questions, answered" align="center" />
          <div className="mt-12 divide-y border-y" style={{ borderColor: `${GOLD}66` }}>
            {day.faqs.map((f, i) => (
              <div key={f.q}>
                <button
                  type="button"
                  onClick={() => setFaq(faq === i ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 border-0 bg-transparent py-6 text-left font-[family-name:var(--font-serif)] text-xl"
                  style={{ color: NAVY }}
                >
                  {f.q}
                  <span className={`cr-plus grid size-8 shrink-0 place-items-center rounded-full border text-lg ${faq === i ? "open" : ""}`} style={{ borderColor: GOLD, color: GOLD_DEEP }}>+</span>
                </button>
                <div className={`cr-faq ${faq === i ? "open" : ""}`}>
                  <div><p className="m-0 pb-6 leading-relaxed opacity-75">{f.a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden px-6 py-28 text-center" style={{ color: IVORY }}>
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

      <footer className="px-6 py-14 text-center" style={{ background: "#071429", color: `${IVORY}bb` }}>
        <p className="m-0 font-[family-name:var(--font-serif)] text-3xl" style={{ color: GOLD }}>{day.name}</p>
        <p className="m-0 mt-3 font-[family-name:var(--font-serif)] italic">{day.motto}</p>
        <p className="m-0 mt-6 text-sm">{day.address} · {day.hours}</p>
        <p className="m-0 mt-1 text-sm">{day.phone} · {day.email}</p>
        <p className="m-0 mt-10 text-xs opacity-50">© {year ?? ""} {day.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}

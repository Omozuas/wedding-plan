"use client";

import { useEffect, useState } from "react";
import { schoolDay, type SchoolDay } from "./school-day";
import { CountUp, Reveal, useCycle, useScrollY } from "./motion";

const CREAM = "#fff8ee";
const INK = "#2b2350";
const CORAL = "#ff6b5b";
const SUN = "#ffc93c";
const MINT = "#3ccfb0";
const SKY = "#5ab8ff";
const GRAPE = "#8b6cff";

const BLOBS = [
  { c: CORAL, size: 38, x: 18, y: 28, d: 0 },
  { c: SUN, size: 34, x: 78, y: 22, d: 0.12 },
  { c: MINT, size: 40, x: 24, y: 76, d: 0.24 },
  { c: SKY, size: 36, x: 72, y: 72, d: 0.36 },
  { c: GRAPE, size: 30, x: 50, y: 50, d: 0.48 },
];

function Wave({ fill, flip = false }: { fill: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-14 w-full md:h-20" style={{ transform: flip ? "scaleY(-1)" : undefined, marginBottom: -1 }} aria-hidden>
      <path d="M0 40C180 90 360 0 540 30s360 70 540 30 270-50 360-10v40H0Z" fill={fill} />
    </svg>
  );
}

/** Bloom — playful / primary & nursery school template. Bouncy intro, blobs, stickers. */
export function Bloom({ day = schoolDay }: { day?: SchoolDay }) {
  const [phase, setPhase] = useState<"pop" | "out" | "gone">("pop");
  const [faq, setFaq] = useState<number | null>(0);
  const y = useScrollY();
  const slide = useCycle(3, 3800);
  const hero = [day.photos.art, day.photos.students, day.photos.library];
  const accents = [CORAL, SUN, MINT, SKY];

  useEffect(() => {
    const a = window.setTimeout(() => setPhase("out"), 2300);
    const b = window.setTimeout(() => setPhase("gone"), 3300);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, []);

  return (
    <div className="overflow-x-clip" style={{ background: CREAM, color: INK }}>
      <style>{`
        .bl-blob { position: absolute; border-radius: 50%; transform: translate(-50%,-50%) scale(0); animation: bl-grow 1.6s cubic-bezier(0.2,1.2,0.3,1) forwards; }
        .bl-out .bl-blob { animation: bl-burst 0.9s ease-in forwards; }
        @keyframes bl-grow { to { transform: translate(-50%,-50%) scale(1); } }
        @keyframes bl-burst { from { transform: translate(-50%,-50%) scale(1); opacity: 1; } to { transform: translate(-50%,-50%) scale(5); opacity: 0; } }
        .bl-letter { display: inline-block; opacity: 0; transform: translateY(40px) scale(0.6); animation: bl-bounce 0.8s cubic-bezier(0.2,1.5,0.4,1) forwards; }
        @keyframes bl-bounce { to { opacity: 1; transform: none; } }
        .bl-float { animation: bl-float 5s ease-in-out infinite; } .bl-float-2 { animation: bl-float 6.5s ease-in-out -1.5s infinite; } .bl-float-3 { animation: bl-float 7.5s ease-in-out -3s infinite; }
        @keyframes bl-float { 0%,100% { transform: translateY(0) rotate(var(--r,0deg)); } 50% { transform: translateY(-16px) rotate(calc(var(--r,0deg) + 6deg)); } }
        .bl-spin { animation: bl-spin 14s linear infinite; } @keyframes bl-spin { to { transform: rotate(360deg); } }
        .bl-morph { animation: bl-morph 9s ease-in-out infinite; }
        @keyframes bl-morph { 0%,100% { border-radius: 58% 42% 55% 45% / 52% 58% 42% 48%; } 50% { border-radius: 42% 58% 45% 55% / 58% 42% 58% 42%; } }
        .bl-wiggle:hover { animation: bl-wiggle 0.6s ease; } @keyframes bl-wiggle { 25% { transform: rotate(-4deg) scale(1.04); } 75% { transform: rotate(4deg) scale(1.04); } }
        .bl-card { transition: transform 0.4s cubic-bezier(0.2,1.4,0.4,1); } .bl-card:hover { transform: translateY(-12px) rotate(-1.5deg) scale(1.03); }
        .bl-pol { transition: transform 0.5s cubic-bezier(0.2,1.4,0.4,1); } .bl-pol:hover { transform: rotate(0deg) scale(1.06) !important; z-index: 5; }
        .bl-marq { animation: bl-marq 24s linear infinite; } @keyframes bl-marq { to { transform: translateX(-50%); } }
        .bl-slide { opacity: 0; transition: opacity 1s ease; } .bl-slide.on { opacity: 1; }
        @media (prefers-reduced-motion: reduce) { .bl-blob, .bl-letter, .bl-float, .bl-float-2, .bl-float-3, .bl-spin, .bl-morph, .bl-marq { animation: none !important; } .bl-blob { transform: translate(-50%,-50%) scale(1); } .bl-letter { opacity: 1; transform: none; } }
      `}</style>

      {/* Intro: blobs bloom, name bounces in, then burst away */}
      {phase !== "gone" && (
        <div className={`fixed inset-0 z-[90] grid place-items-center overflow-hidden ${phase === "out" ? "bl-out" : ""}`} style={{ background: CREAM, transition: "opacity 0.9s ease", opacity: phase === "out" ? 0 : 1, pointerEvents: "none" }} aria-hidden>
          {BLOBS.map((b, i) => (
            <span key={i} className="bl-blob" style={{ background: b.c, width: `${b.size}vmax`, height: `${b.size}vmax`, left: `${b.x}%`, top: `${b.y}%`, animationDelay: `${b.d}s`, opacity: 0.9 }} />
          ))}
          <h1 className="relative m-0 px-4 text-center font-[family-name:var(--font-display)] text-[clamp(2.6rem,10vw,7rem)] leading-[0.95] font-extrabold tracking-[-0.05em]" style={{ color: INK }}>
            {day.name.split("").map((ch, i) => (
              <span key={i} className="bl-letter" style={{ animationDelay: `${0.7 + i * 0.05}s` }}>
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </h1>
        </div>
      )}

      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-3 md:px-10" style={{ background: y > 40 ? `${CREAM}ee` : "transparent", backdropFilter: y > 40 ? "blur(8px)" : "none", transition: "background 0.3s" }}>
        <p className="m-0 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-[-0.04em]">
          <span style={{ color: CORAL }}>w</span><span style={{ color: SUN }}>e</span><span style={{ color: MINT }}>s</span><span style={{ color: SKY }}>t</span>brook
        </p>
        <nav className="hidden gap-7 font-[family-name:var(--font-display)] text-sm font-extrabold md:flex">
          {[["Learn", "bl-learn"], ["Our day", "bl-day"], ["Teachers", "bl-teachers"], ["News", "bl-news"], ["FAQ", "bl-faq"]].map(([l, id]) => (
            <a key={id} href={`#${id}`} className="bl-wiggle no-underline" style={{ color: INK }}>{l}</a>
          ))}
        </nav>
        <a href="#bl-join" className="bl-wiggle rounded-full px-6 py-2.5 font-[family-name:var(--font-display)] text-sm font-extrabold no-underline" style={{ background: CORAL, color: "white", boxShadow: `0 5px 0 ${INK}` }}>
          Join us!
        </a>
      </header>

      {/* Hero */}
      <section className="relative grid min-h-[100dvh] items-center gap-8 overflow-hidden px-6 pt-28 pb-16 md:grid-cols-2 md:px-14">
        <span className="bl-float absolute top-28 left-[6%] size-10 rounded-full" style={{ background: SUN }} />
        <span className="bl-float-2 absolute bottom-24 left-[44%] size-6 rounded-full" style={{ background: MINT }} />
        <span className="bl-float-3 absolute top-40 right-[8%] size-8 rotate-12 rounded-lg" style={{ background: SKY }} />
        <svg className="bl-spin absolute right-[42%] bottom-12 hidden md:block" width="64" height="64" viewBox="0 0 24 24" fill={GRAPE} aria-hidden><path d="m12 0 3 9h9l-7 5 3 10-8-6-8 6 3-10-7-5h9z" /></svg>
        <div className="relative z-10" style={{ transform: `translateY(${Math.min(y, 500) * -0.06}px)` }}>
          <p className="m-0 inline-block rounded-full px-4 py-1.5 font-[family-name:var(--font-ui)] text-sm font-medium" style={{ background: MINT, color: INK }}>🎒 Nursery · Primary · Secondary</p>
          <h1 className="m-0 mt-5 font-[family-name:var(--font-display)] text-[clamp(2.8rem,8vw,6.2rem)] leading-[0.92] font-extrabold tracking-[-0.05em]">
            Where little <span style={{ color: CORAL }}>wonders</span> grow big.
          </h1>
          <p className="m-0 mt-5 max-w-lg text-lg leading-relaxed opacity-80">{day.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#bl-join" className="bl-wiggle rounded-full px-8 py-4 font-[family-name:var(--font-display)] font-extrabold no-underline" style={{ background: SUN, color: INK, boxShadow: `0 6px 0 ${INK}` }}>Book a visit</a>
            <a href="#bl-learn" className="bl-wiggle rounded-full border-2 px-8 py-4 font-[family-name:var(--font-display)] font-extrabold no-underline" style={{ borderColor: INK, color: INK }}>See what we do</a>
          </div>
        </div>
        <div className="relative z-10 mx-auto w-full max-w-lg">
          <div className="bl-morph relative aspect-square w-full overflow-hidden" style={{ boxShadow: `0 0 0 10px ${SUN}, 14px 18px 0 10px ${INK}` }}>
            {hero.map((p, i) => (
              <img key={p.src} src={p.src} alt={p.alt} className={`bl-slide absolute inset-0 size-full object-cover ${i === slide ? "on" : ""}`} style={{ objectPosition: p.focus }} />
            ))}
          </div>
          <div className="bl-spin absolute -top-6 -right-4 grid size-28 place-items-center rounded-full text-center font-[family-name:var(--font-display)] text-xs leading-tight font-extrabold" style={{ background: CORAL, color: "white" }}>
            <span style={{ animation: "none" }}>FUN<br />GUARAN-<br />TEED!</span>
          </div>
          <span className="bl-float absolute -bottom-6 -left-6 rounded-2xl px-4 py-2 font-[family-name:var(--font-display)] font-extrabold" style={{ background: SKY, color: INK, ["--r" as string]: "-6deg" }}>1,800+ happy kids</span>
        </div>
      </section>

      <Wave fill={SUN} />
      <div className="overflow-hidden py-3" style={{ background: SUN }}>
        <p className="bl-marq m-0 flex w-max gap-10 font-[family-name:var(--font-display)] text-3xl font-extrabold whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex gap-10">{Array.from({ length: 6 }).map((__, j) => <span key={j}>🎨 Art ⚽ Sport 🔬 Science 📚 Reading 🎵 Music</span>)}</span>
          ))}
        </p>
      </div>
      <Wave fill={SUN} flip />

      {/* Programmes */}
      <section id="bl-learn" className="px-6 py-20 md:px-14">
        <Reveal className="text-center">
          <h2 className="m-0 font-[family-name:var(--font-display)] text-[clamp(2.4rem,6vw,4.4rem)] font-extrabold tracking-[-0.04em]">Pick your <span style={{ color: GRAPE }}>adventure</span></h2>
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {day.programmes.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <article className="bl-card h-full rounded-[2rem] p-7" style={{ background: accents[i], boxShadow: `0 8px 0 ${INK}`, color: i === 0 ? "white" : INK }}>
                <span className="bl-float grid size-14 place-items-center rounded-2xl text-2xl" style={{ background: CREAM, color: INK }}>{p.icon}</span>
                <h3 className="m-0 mt-5 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-[-0.03em]">{p.title}</h3>
                <p className="m-0 mt-1 font-[family-name:var(--font-ui)] text-sm font-medium opacity-80">{p.range}</p>
                <p className="m-0 mt-3 leading-relaxed">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Polaroids */}
      <section className="px-6 pb-24 md:px-14" style={{ background: `linear-gradient(${CREAM}, #ffe9d6)` }}>
        <Reveal className="text-center">
          <h2 className="m-0 font-[family-name:var(--font-display)] text-[clamp(2.4rem,6vw,4.4rem)] font-extrabold tracking-[-0.04em]">Snapshots from our days 📸</h2>
        </Reveal>
        <div className="mx-auto mt-14 flex max-w-6xl flex-wrap justify-center gap-8">
          {[day.photos.art, day.photos.sports, day.photos.lab, day.photos.students, day.photos.library, day.photos.campus].map((p, i) => (
            <Reveal key={p.src} delay={i * 0.08} from="zoom">
              <figure className="bl-pol m-0 w-64 bg-white p-3 pb-6" style={{ transform: `rotate(${[-4, 3, -2, 5, -3, 2][i]}deg)`, boxShadow: `6px 8px 0 ${accents[i % 4]}` }}>
                <img src={p.src} alt={p.alt} className="aspect-square w-full object-cover" style={{ objectPosition: p.focus }} />
                <figcaption className="mt-3 text-center font-[family-name:var(--font-display)] text-sm font-extrabold">{["Messy & magical", "Go team!", "Mini scientists", "Best friends", "Story time", "Our happy place"][i]}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 py-20 md:px-14" style={{ background: INK, color: CREAM }}>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 text-center md:grid-cols-4">
          {day.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} from="zoom">
              <div className="bl-wiggle mx-auto grid size-36 place-items-center rounded-full md:size-40" style={{ background: accents[i], color: INK }}>
                <div>
                  <p className="m-0 font-[family-name:var(--font-display)] text-4xl leading-none font-extrabold"><CountUp value={s.value} suffix={s.suffix} /></p>
                  <p className="m-0 mt-1 px-2 text-xs font-medium">{s.label}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Events & words */}
      <section className="px-6 py-24 md:px-14">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <div>
            <Reveal><h2 className="m-0 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-[-0.04em]">Save the date 🗓️</h2></Reveal>
            <ul className="m-0 mt-6 grid list-none gap-4 p-0">
              {day.events.map((e, i) => (
                <Reveal key={e.title} delay={i * 0.08} from="left">
                  <li className="bl-wiggle flex items-center gap-4 rounded-3xl p-4" style={{ background: "white", boxShadow: `0 5px 0 ${accents[i]}` }}>
                    <span className="grid size-16 shrink-0 place-items-center rounded-2xl text-center font-[family-name:var(--font-display)] leading-none font-extrabold" style={{ background: accents[i], color: INK }}>
                      <span className="text-2xl">{e.day}<br /><span className="text-[0.65rem]">{e.month}</span></span>
                    </span>
                    <span><span className="block font-[family-name:var(--font-display)] font-extrabold">{e.title}</span><span className="text-sm opacity-60">{e.time}</span></span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="grid content-start gap-5">
            <Reveal><h2 className="m-0 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-[-0.04em]">Kind words 💛</h2></Reveal>
            {day.testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1} from="right">
                <figure className="m-0 rounded-[2rem] p-6" style={{ background: accents[(i + 1) % 4], transform: `rotate(${[-1.5, 1.2, -0.8][i]}deg)` }}>
                  <blockquote className="m-0 text-lg leading-snug font-medium">“{t.quote}”</blockquote>
                  <figcaption className="mt-3 text-sm font-medium opacity-75">— {t.name}, {t.role}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* A day + clubs */}
      <section id="bl-day" className="px-6 pb-24 md:px-14">
        <div className="mx-auto grid max-w-6xl items-start gap-12 md:grid-cols-[1fr_1.1fr]">
          <Reveal from="left">
            <h2 className="m-0 font-[family-name:var(--font-display)] text-[clamp(2.4rem,6vw,4.2rem)] leading-[0.95] font-extrabold tracking-[-0.04em]">A day at <span style={{ color: SKY }}>Westbrook</span> ☀️</h2>
            <p className="m-0 mt-4 max-w-md text-lg opacity-75">{day.hours}. Breakfast club and after-school care are always on offer.</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {day.clubs.map((c, i) => (
                <span key={c} className="bl-wiggle rounded-full px-4 py-2 text-sm font-medium" style={{ background: accents[i % 4], color: i % 4 === 0 ? "white" : INK, transform: `rotate(${[-2, 1.5, -1, 2][i % 4]}deg)` }}>{c}</span>
              ))}
            </div>
          </Reveal>
          <ol className="m-0 grid list-none gap-3 p-0">
            {day.timetable.map((t, i) => (
              <Reveal key={t.time} delay={i * 0.06} from="right">
                <li className="flex items-center gap-4 rounded-full bg-white py-2 pr-6 pl-2" style={{ boxShadow: `0 4px 0 ${accents[i % 4]}` }}>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full font-[family-name:var(--font-display)] text-sm font-extrabold" style={{ background: accents[i % 4], color: i % 4 === 0 ? "white" : INK }}>{t.time}</span>
                  <span className="font-medium">{t.title}</span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Teachers */}
      <section id="bl-teachers" className="px-6 py-20 md:px-14" style={{ background: "#ffe9d6" }}>
        <Reveal className="text-center">
          <h2 className="m-0 font-[family-name:var(--font-display)] text-[clamp(2.4rem,6vw,4.2rem)] font-extrabold tracking-[-0.04em]">Meet the grown-ups 👩‍🏫</h2>
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {day.staff.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.1} from="zoom">
              <div className="text-center">
                <div className="bl-morph bl-wiggle mx-auto grid size-32 place-items-center font-[family-name:var(--font-display)] text-3xl font-extrabold" style={{ background: accents[i], color: i === 0 ? "white" : INK, boxShadow: `0 6px 0 ${INK}` }}>
                  {s.name.split(" ").slice(-2).map((w) => w[0]).join("")}
                </div>
                <p className="m-0 mt-5 font-[family-name:var(--font-display)] text-lg font-extrabold">{s.name}</p>
                <p className="m-0 mt-1 text-sm opacity-70">{s.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* News */}
      <section id="bl-news" className="px-6 py-24 md:px-14">
        <Reveal className="text-center">
          <h2 className="m-0 font-[family-name:var(--font-display)] text-[clamp(2.4rem,6vw,4.2rem)] font-extrabold tracking-[-0.04em]">Fresh from the playground 📰</h2>
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3">
          {day.news.map((n, i) => (
            <Reveal key={n.title} delay={i * 0.1}>
              <article className="bl-card h-full rounded-[2rem] bg-white p-7" style={{ boxShadow: `0 8px 0 ${accents[i]}` }}>
                <span className="inline-block rounded-full px-3 py-1 text-xs font-medium" style={{ background: accents[i], color: i === 0 ? "white" : INK }}>{n.tag} · {n.date}</span>
                <h3 className="m-0 mt-4 font-[family-name:var(--font-display)] text-xl leading-snug font-extrabold tracking-[-0.02em]">{n.title}</h3>
                <p className="m-0 mt-3 leading-relaxed opacity-75">{n.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Admissions steps + fees */}
      <section className="px-6 pb-24 md:px-14">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <h2 className="m-0 font-[family-name:var(--font-display)] text-[clamp(2.4rem,6vw,4.2rem)] font-extrabold tracking-[-0.04em]">Join in 4 easy steps 🚀</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {day.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1} from="zoom">
                <div className="bl-card relative h-full rounded-[2rem] p-7 pt-10" style={{ background: accents[i], color: i === 0 ? "white" : INK, boxShadow: `0 8px 0 ${INK}` }}>
                  <span className="absolute -top-5 left-6 grid size-12 place-items-center rounded-full font-[family-name:var(--font-display)] text-xl font-extrabold" style={{ background: INK, color: CREAM }}>{i + 1}</span>
                  <h3 className="m-0 font-[family-name:var(--font-display)] text-xl font-extrabold">{s.title}</h3>
                  <p className="m-0 mt-2 text-sm leading-relaxed">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <div className="grid gap-4 rounded-[2rem] bg-white p-6 sm:grid-cols-2 lg:grid-cols-4" style={{ boxShadow: `0 8px 0 ${INK}` }}>
              {day.fees.map((f, i) => (
                <div key={f.stage} className="rounded-2xl p-5 text-center" style={{ background: `${accents[i]}33` }}>
                  <p className="m-0 font-[family-name:var(--font-display)] font-extrabold">{f.stage}</p>
                  <p className="m-0 text-xs opacity-60">{f.range}</p>
                  <p className="m-0 mt-2 font-[family-name:var(--font-display)] text-2xl font-extrabold">{f.fee}</p>
                  <p className="m-0 text-xs opacity-60">{f.note} · sample fee</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="bl-faq" className="px-6 pb-24 md:px-14">
        <div className="mx-auto max-w-3xl">
          <Reveal className="text-center">
            <h2 className="m-0 font-[family-name:var(--font-display)] text-[clamp(2.4rem,6vw,4.2rem)] font-extrabold tracking-[-0.04em]">Grown-up questions 🤔</h2>
          </Reveal>
          <div className="mt-10 grid gap-4">
            {day.faqs.map((f, i) => (
              <div key={f.q} className="overflow-hidden rounded-3xl bg-white" style={{ boxShadow: `0 5px 0 ${accents[i % 4]}` }}>
                <button type="button" onClick={() => setFaq(faq === i ? null : i)} className="flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-6 py-5 text-left font-[family-name:var(--font-display)] text-lg font-extrabold" style={{ color: INK }}>
                  {f.q}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full text-xl transition-transform" style={{ background: accents[i % 4], color: i % 4 === 0 ? "white" : INK, transform: faq === i ? "rotate(45deg)" : "none" }}>+</span>
                </button>
                <div className="grid transition-[grid-template-rows] duration-300" style={{ gridTemplateRows: faq === i ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden"><p className="m-0 px-6 pb-5 leading-relaxed opacity-75">{f.a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="bl-join" className="relative overflow-hidden px-6 py-24 text-center" style={{ background: CORAL, color: "white" }}>
        <span className="bl-float absolute top-8 left-[10%] size-16 rounded-full" style={{ background: SUN }} />
        <span className="bl-float-2 absolute right-[12%] bottom-10 size-12 rounded-full" style={{ background: MINT }} />
        <span className="bl-float-3 absolute top-1/2 right-[6%] size-8 rotate-12 rounded-lg" style={{ background: SKY }} />
        <Reveal className="relative">
          <h2 className="m-0 font-[family-name:var(--font-display)] text-[clamp(2.6rem,8vw,6rem)] leading-[0.92] font-extrabold tracking-[-0.05em]">Come play,<br />come learn!</h2>
          <p className="mx-auto mt-5 max-w-md text-lg opacity-90">Admissions are open. Pop in for a tour — snacks included!</p>
          <a href={`mailto:${day.email}`} className="bl-wiggle mt-9 inline-block rounded-full px-10 py-5 font-[family-name:var(--font-display)] text-lg font-extrabold no-underline" style={{ background: SUN, color: INK, boxShadow: `0 7px 0 ${INK}` }}>Say hello 👋</a>
        </Reveal>
      </section>
      <footer className="px-6 py-12" style={{ background: INK, color: `${CREAM}cc` }}>
        <div className="mx-auto grid max-w-5xl gap-8 text-sm md:grid-cols-3">
          <div>
            <p className="m-0 font-[family-name:var(--font-display)] text-2xl font-extrabold" style={{ color: SUN }}>{day.name}</p>
            <p className="m-0 mt-2 opacity-80">{day.motto}</p>
          </div>
          <div className="leading-loose">
            <p className="m-0 font-medium" style={{ color: MINT }}>Visit us</p>
            <p className="m-0">{day.address}</p>
            <p className="m-0">{day.hours}</p>
          </div>
          <div className="leading-loose">
            <p className="m-0 font-medium" style={{ color: MINT }}>Say hello</p>
            <p className="m-0">{day.phone}</p>
            <p className="m-0">{day.email}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

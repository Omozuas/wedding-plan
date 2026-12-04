"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { schoolDay, type SchoolDay } from "./school-day";
import { CountUp, Reveal, useCurrentYear, useCycle, useScrollY } from "./motion";

const INK = "#0d1530";
const BLUE = "#2338ff";
const TEAL = "#00c2a8";
const SUN = "#ffb020";
const BG = "#f6f7fc";
const LINE = "#0d153018";

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className="m-0 flex items-center gap-3 font-[family-name:var(--font-ui)] text-[0.72rem] font-medium tracking-[0.24em] uppercase" style={{ color: light ? "#ffffffcc" : BLUE }}>
      <span className="block h-0.5 w-8" style={{ background: light ? TEAL : BLUE }} />
      {children}
    </p>
  );
}

/** Spark — modern, professional school template. Photo-mask intro, interactive programmes, admissions flow. */
export function Spark({ day = schoolDay }: { day?: SchoolDay }) {
  const [intro, setIntro] = useState<"in" | "open" | "gone">("in");
  const [tab, setTab] = useState(0);
  const [faq, setFaq] = useState<number | null>(0);
  const [sent, setSent] = useState("");
  const y = useScrollY();
  const year = useCurrentYear();
  const quote = useCycle(day.testimonials.length, 5200);
  const hero = useCycle(3, 4800);
  const heroPhotos = [day.photos.students, day.photos.lab, day.photos.library];

  useEffect(() => {
    const a = window.setTimeout(() => setIntro("open"), 1400);
    const b = window.setTimeout(() => setIntro("gone"), 2700);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, []);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(String(new FormData(e.currentTarget).get("parent") || "").trim() || "there");
  }

  const stage = day.programmes[tab];
  const stagePhoto = [day.photos.art, day.photos.library, day.photos.lab, day.photos.students][tab];

  return (
    <div className="overflow-x-clip" style={{ background: BG, color: INK }}>
      <style>{`
        .sp-wipe { transition: clip-path 1.2s cubic-bezier(0.77,0,0.18,1), opacity 0.5s ease 0.9s; clip-path: inset(0 0 0 0); }
        .sp-wipe.open { clip-path: inset(0 0 100% 0); opacity: 0; pointer-events: none; }
        .sp-line { transform-origin: left; animation: sp-line 1.2s cubic-bezier(0.77,0,0.18,1) both; } @keyframes sp-line { from { transform: scaleX(0); } }
        .sp-rise { animation: sp-rise 0.9s cubic-bezier(0.16,0.84,0.3,1) both; } @keyframes sp-rise { from { opacity: 0; transform: translateY(30px); } }
        .sp-float { animation: sp-float 6s ease-in-out infinite; } .sp-float-2 { animation: sp-float 7s ease-in-out -2s infinite; }
        @keyframes sp-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        .sp-slide { opacity: 0; transform: scale(1.06); transition: opacity 1.2s ease, transform 6s ease; } .sp-slide.on { opacity: 1; transform: scale(1); }
        .sp-marq { animation: sp-marq 30s linear infinite; } @keyframes sp-marq { to { transform: translateX(-50%); } }
        .sp-card { transition: transform 0.45s cubic-bezier(0.16,0.84,0.3,1), box-shadow 0.45s ease; }
        .sp-card:hover { transform: translateY(-8px); box-shadow: 0 28px 50px -24px ${BLUE}66; }
        .sp-img img { transition: transform 1.1s cubic-bezier(0.16,0.84,0.3,1); } .sp-img:hover img { transform: scale(1.07); }
        .sp-faq { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.4s ease; } .sp-faq.open { grid-template-rows: 1fr; } .sp-faq > div { overflow: hidden; }
        .sp-btn { position: relative; overflow: hidden; } .sp-btn::after { content: ""; position: absolute; inset: 0; background: linear-gradient(110deg, transparent 35%, #ffffff55 50%, transparent 65%); transform: translateX(-120%); transition: transform 0.7s ease; } .sp-btn:hover::after { transform: translateX(120%); }
        .sp-fade { animation: sp-fade 0.6s ease both; } @keyframes sp-fade { from { opacity: 0; transform: translateY(12px); } }
        @media (prefers-reduced-motion: reduce) { .sp-wipe { display: none; } .sp-line, .sp-rise, .sp-float, .sp-float-2, .sp-marq, .sp-fade { animation: none !important; } }
      `}</style>

      {/* Intro: a photo-mask wipe */}
      {intro !== "gone" && (
        <div className={`sp-wipe fixed inset-0 z-[90] grid place-items-center text-center text-white ${intro === "open" ? "open" : ""}`} style={{ background: INK }} aria-hidden>
          <img src={day.photos.campus.src} alt="" className="absolute inset-0 size-full object-cover opacity-30" />
          <div className="relative px-6">
            <p className="sp-rise m-0 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.5em] uppercase" style={{ color: TEAL }}>Welcome to</p>
            <h1 className="sp-rise m-0 mt-4 font-[family-name:var(--font-display)] text-[clamp(2.4rem,9vw,6.4rem)] leading-[0.95] font-extrabold tracking-[-0.05em]" style={{ animationDelay: "0.15s" }}>{day.name}</h1>
            <div className="sp-line mx-auto mt-6 h-0.5 w-40" style={{ background: SUN, animationDelay: "0.4s" }} />
            <p className="sp-rise m-0 mt-5 text-lg opacity-80" style={{ animationDelay: "0.6s" }}>{day.motto}</p>
          </div>
        </div>
      )}

      {/* Announcement + nav */}
      <div className="px-4 py-2 text-center font-[family-name:var(--font-ui)] text-xs font-medium text-white md:text-sm" style={{ background: BLUE }}>
        {day.announcement}
      </div>
      <header className="sticky top-0 z-50 flex items-center justify-between px-5 py-4 transition-all duration-300 md:px-12" style={{ background: y > 40 ? "#ffffffee" : BG, backdropFilter: "blur(10px)", boxShadow: y > 40 ? `0 1px 0 ${LINE}` : "none" }}>
        <a href="#sp-top" className="flex items-center gap-3 no-underline" style={{ color: INK }}>
          <span className="grid size-10 place-items-center rounded-xl font-[family-name:var(--font-display)] text-lg font-extrabold text-white" style={{ background: BLUE }}>W</span>
          <span className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-[-0.04em]">{day.short}</span>
        </a>
        <nav className="hidden gap-8 font-[family-name:var(--font-ui)] text-sm font-medium md:flex">
          {[["About", "sp-about"], ["Programmes", "sp-programmes"], ["Campus", "sp-campus"], ["News", "sp-news"], ["Admissions", "sp-admissions"]].map(([l, id]) => (
            <a key={id} href={`#${id}`} className="no-underline opacity-75 transition hover:opacity-100" style={{ color: INK }}>{l}</a>
          ))}
        </nav>
        <a href="#sp-admissions" className="sp-btn rounded-full px-5 py-2.5 font-[family-name:var(--font-ui)] text-sm font-medium text-white no-underline" style={{ background: INK }}>Apply now</a>
      </header>

      {/* Hero */}
      <section id="sp-top" className="relative grid items-center gap-10 px-5 pt-12 pb-20 md:grid-cols-[1.05fr_1fr] md:px-12 md:pt-20">
        <div>
          <Eyebrow>{day.location} · Est. {day.founded}</Eyebrow>
          <h1 className="m-0 mt-6 font-[family-name:var(--font-display)] text-[clamp(2.8rem,7.4vw,6rem)] leading-[0.95] font-extrabold tracking-[-0.055em]">
            An education that <span className="relative whitespace-nowrap" style={{ color: BLUE }}>opens doors<svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none" preserveAspectRatio="none" aria-hidden><path d="M2 8C60 2 140 2 298 8" stroke={SUN} strokeWidth="5" strokeLinecap="round" /></svg></span>.
          </h1>
          <p className="m-0 mt-7 max-w-lg text-lg leading-relaxed opacity-75">{day.intro}</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#sp-admissions" className="sp-btn rounded-full px-8 py-4 font-[family-name:var(--font-ui)] font-medium text-white no-underline" style={{ background: BLUE }}>Book a campus tour</a>
            <a href="#sp-programmes" className="rounded-full border px-8 py-4 font-[family-name:var(--font-ui)] font-medium no-underline transition hover:bg-white" style={{ borderColor: INK, color: INK }}>Explore programmes</a>
          </div>
          <div className="mt-10 flex items-center gap-8">
            {day.stats.slice(0, 3).map((s) => (
              <div key={s.label}>
                <p className="m-0 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[-0.04em]"><CountUp value={s.value} suffix={s.suffix} /></p>
                <p className="m-0 text-xs opacity-60">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-xl">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem]" style={{ boxShadow: `0 40px 80px -30px ${BLUE}88` }}>
            {heroPhotos.map((p, i) => (
              <img key={p.src} src={p.src} alt={p.alt} className={`sp-slide absolute inset-0 size-full object-cover ${i === hero ? "on" : ""}`} style={{ objectPosition: p.focus }} />
            ))}
            <div className="absolute inset-x-0 bottom-0 flex gap-1.5 p-4">
              {heroPhotos.map((p, i) => (
                <span key={p.src} className="h-1 flex-1 rounded-full" style={{ background: i === hero ? "white" : "#ffffff55" }} />
              ))}
            </div>
          </div>
          <div className="sp-float absolute -top-5 -left-4 rounded-2xl bg-white px-5 py-4 md:-left-10" style={{ boxShadow: "0 20px 40px -20px #0d153066" }}>
            <p className="m-0 font-[family-name:var(--font-display)] text-2xl font-extrabold" style={{ color: TEAL }}>98%</p>
            <p className="m-0 text-xs opacity-60">University placement</p>
          </div>
          <div className="sp-float-2 absolute -right-3 bottom-16 rounded-2xl px-5 py-4 text-white md:-right-8" style={{ background: INK, boxShadow: "0 20px 40px -20px #0d1530aa" }}>
            <p className="m-0 font-[family-name:var(--font-display)] text-lg font-extrabold">Now enrolling</p>
            <p className="m-0 text-xs opacity-70">2027 / 2028 intake</p>
          </div>
        </div>
      </section>

      {/* Accreditation strip */}
      <section className="overflow-hidden border-y py-5" style={{ borderColor: LINE, background: "white" }}>
        <p className="sp-marq m-0 flex w-max gap-14 font-[family-name:var(--font-display)] text-lg font-extrabold tracking-[-0.02em] whitespace-nowrap opacity-60">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex gap-14">{Array.from({ length: 4 }).map((__, j) => day.accreditations.map((a) => <span key={`${j}-${a}`}>{a}</span>))}</span>
          ))}
        </p>
      </section>

      {/* About */}
      <section id="sp-about" className="grid items-center gap-14 px-5 py-24 md:grid-cols-2 md:px-12">
        <Reveal from="left" className="relative">
          <div className="sp-img overflow-hidden rounded-[2rem]"><img src={day.photos.campus.src} alt={day.photos.campus.alt} className="aspect-[4/3] w-full object-cover" /></div>
          <div className="sp-img absolute -right-3 -bottom-8 w-2/5 overflow-hidden rounded-2xl border-4 border-white md:-right-8"><img src={day.photos.art.src} alt={day.photos.art.alt} className="aspect-square w-full object-cover" /></div>
        </Reveal>
        <Reveal from="right">
          <Eyebrow>About {day.short}</Eyebrow>
          <h2 className="m-0 mt-5 font-[family-name:var(--font-display)] text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1] font-extrabold tracking-[-0.05em]">Rigorous learning. Genuine care.</h2>
          <p className="m-0 mt-5 max-w-xl text-lg leading-relaxed opacity-75">{day.tagline} {day.intro}</p>
          <ul className="m-0 mt-7 grid list-none gap-3 p-0 sm:grid-cols-2">
            {["Cambridge & Nigerian curricula", "Average class size of 18", "Qualified, mentoring teachers", "Safe, gated 6-acre campus"].map((t) => (
              <li key={t} className="flex items-center gap-3 text-sm font-medium"><span className="grid size-6 place-items-center rounded-full text-xs text-white" style={{ background: TEAL }}>✓</span>{t}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Programmes (interactive tabs) */}
      <section id="sp-programmes" className="px-5 py-24 md:px-12" style={{ background: INK, color: "white" }}>
        <div className="mx-auto max-w-6xl">
          <Reveal><Eyebrow light>Programmes</Eyebrow><h2 className="m-0 mt-5 max-w-2xl font-[family-name:var(--font-display)] text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1] font-extrabold tracking-[-0.05em]">A clear path from first day to graduation</h2></Reveal>
          <div className="mt-10 flex flex-wrap gap-2">
            {day.programmes.map((p, i) => (
              <button key={p.title} type="button" onClick={() => setTab(i)} className="cursor-pointer rounded-full border px-6 py-3 font-[family-name:var(--font-ui)] text-sm font-medium transition" style={{ borderColor: i === tab ? TEAL : "#ffffff33", background: i === tab ? TEAL : "transparent", color: i === tab ? INK : "white" }}>
                {p.title}
              </button>
            ))}
          </div>
          <div key={tab} className="sp-fade mt-8 grid items-center gap-8 md:grid-cols-2">
            <div className="sp-img overflow-hidden rounded-[1.6rem]"><img src={stagePhoto.src} alt={stagePhoto.alt} className="aspect-[4/3] w-full object-cover" style={{ objectPosition: stagePhoto.focus }} /></div>
            <div>
              <p className="m-0 font-[family-name:var(--font-ui)] text-sm tracking-[0.2em] uppercase" style={{ color: SUN }}>{stage.range}</p>
              <h3 className="m-0 mt-3 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-[-0.04em]">{stage.title}</h3>
              <p className="m-0 mt-4 text-lg leading-relaxed opacity-80">{stage.text}</p>
              <p className="m-0 mt-6 text-sm opacity-60">Tuition from <strong style={{ color: TEAL }}>{day.fees[tab].fee}</strong> {day.fees[tab].note}</p>
              <a href="#sp-admissions" className="sp-btn mt-6 inline-block rounded-full px-7 py-3.5 font-[family-name:var(--font-ui)] text-sm font-medium no-underline" style={{ background: "white", color: INK }}>Enquire about {stage.title}</a>
            </div>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="px-5 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal><Eyebrow>Why {day.short}</Eyebrow><h2 className="m-0 mt-5 max-w-2xl font-[family-name:var(--font-display)] text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1] font-extrabold tracking-[-0.05em]">Everything a modern school should be</h2></Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {day.features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.07}>
                <article className="sp-card h-full rounded-3xl bg-white p-7" style={{ boxShadow: `0 0 0 1px ${LINE}` }}>
                  <span className="grid size-12 place-items-center rounded-2xl text-xl text-white" style={{ background: [BLUE, TEAL, SUN, INK, BLUE, TEAL][i] }}>{f.icon}</span>
                  <h3 className="m-0 mt-5 font-[family-name:var(--font-display)] text-xl font-extrabold tracking-[-0.03em]">{f.title}</h3>
                  <p className="m-0 mt-2 leading-relaxed opacity-70">{f.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Campus & facilities */}
      <section id="sp-campus" className="px-5 pb-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal><Eyebrow>Campus &amp; facilities</Eyebrow><h2 className="m-0 mt-5 max-w-2xl font-[family-name:var(--font-display)] text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1] font-extrabold tracking-[-0.05em]">Spaces built for curiosity</h2></Reveal>
          <div className="mt-12 grid auto-rows-[15rem] gap-4 md:auto-rows-[17rem] md:grid-cols-3">
            {[
              { p: day.photos.lab, f: day.facilities[0], c: "md:col-span-2" },
              { p: day.photos.library, f: day.facilities[1], c: "" },
              { p: day.photos.sports, f: day.facilities[2], c: "" },
              { p: day.photos.art, f: day.facilities[3], c: "md:col-span-2" },
            ].map(({ p, f, c }, i) => (
              <Reveal key={f.title} delay={i * 0.08} from="zoom" className={c}>
                <figure className="sp-img relative m-0 size-full overflow-hidden rounded-3xl">
                  <img src={p.src} alt={p.alt} className="size-full object-cover" style={{ objectPosition: p.focus }} />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(transparent 35%, #0d1530ee)" }} />
                  <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="m-0 font-[family-name:var(--font-display)] text-xl font-extrabold tracking-[-0.03em]">{f.title}</p>
                    <p className="m-0 mt-1 text-sm opacity-80">{f.text}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8">
            <div className="flex flex-wrap gap-2">
              {day.clubs.map((c) => (
                <span key={c} className="rounded-full bg-white px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5" style={{ boxShadow: `0 0 0 1px ${LINE}` }}>{c}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* A day at school */}
      <section className="px-5 py-24 md:px-12" style={{ background: "white" }}>
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <Reveal from="left">
            <Eyebrow>A day at {day.short}</Eyebrow>
            <h2 className="m-0 mt-5 font-[family-name:var(--font-display)] text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1] font-extrabold tracking-[-0.05em]">Balanced, busy and joyful</h2>
            <p className="m-0 mt-5 text-lg leading-relaxed opacity-70">{day.hours}. Breakfast and after-school clubs are available for all stages.</p>
            <div className="sp-img mt-8 overflow-hidden rounded-3xl"><img src={day.photos.sports.src} alt={day.photos.sports.alt} className="aspect-[16/10] w-full object-cover" /></div>
          </Reveal>
          <ol className="relative m-0 list-none p-0">
            <span className="absolute top-2 bottom-2 left-[1.15rem] w-0.5" style={{ background: LINE }} />
            {day.timetable.map((t, i) => (
              <Reveal key={t.time} delay={i * 0.06} from="right">
                <li className="relative flex items-center gap-6 py-4">
                  <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full text-xs font-bold text-white" style={{ background: i % 2 ? TEAL : BLUE }}>{i + 1}</span>
                  <span className="w-14 font-[family-name:var(--font-display)] text-lg font-extrabold">{t.time}</span>
                  <span className="text-lg opacity-80">{t.title}</span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Results */}
      <section className="px-5 py-20 md:px-12" style={{ background: BLUE, color: "white" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 text-center md:grid-cols-4">
          {day.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} from="zoom">
              <p className="m-0 font-[family-name:var(--font-display)] text-[clamp(2.6rem,6vw,4.6rem)] leading-none font-extrabold tracking-[-0.05em]"><CountUp value={s.value} suffix={s.suffix} /></p>
              <p className="m-0 mt-2 text-sm opacity-80">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* News + events */}
      <section id="sp-news" className="px-5 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal><Eyebrow>News &amp; events</Eyebrow><h2 className="m-0 mt-5 font-[family-name:var(--font-display)] text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1] font-extrabold tracking-[-0.05em]">What&apos;s happening</h2></Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {day.news.map((n, i) => (
              <Reveal key={n.title} delay={i * 0.1}>
                <article className="sp-card h-full rounded-3xl bg-white p-7" style={{ boxShadow: `0 0 0 1px ${LINE}` }}>
                  <div className="flex items-center justify-between text-xs"><span className="rounded-full px-3 py-1 font-medium text-white" style={{ background: [BLUE, TEAL, SUN][i] }}>{n.tag}</span><span className="opacity-50">{n.date}</span></div>
                  <h3 className="m-0 mt-5 font-[family-name:var(--font-display)] text-xl leading-snug font-extrabold tracking-[-0.03em]">{n.title}</h3>
                  <p className="m-0 mt-3 leading-relaxed opacity-70">{n.text}</p>
                  <p className="m-0 mt-5 text-sm font-medium" style={{ color: BLUE }}>Read more →</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 grid gap-3 md:grid-cols-2">
            {day.events.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.07}>
                <div className="flex items-center gap-5 rounded-2xl bg-white p-4" style={{ boxShadow: `0 0 0 1px ${LINE}` }}>
                  <span className="grid size-16 shrink-0 place-items-center rounded-xl text-center font-[family-name:var(--font-display)] leading-none font-extrabold text-white" style={{ background: INK }}><span className="text-2xl">{e.day}<br /><span className="text-[0.65rem] font-medium" style={{ color: TEAL }}>{e.month}</span></span></span>
                  <span><span className="block font-[family-name:var(--font-display)] text-lg font-extrabold tracking-[-0.02em]">{e.title}</span><span className="text-sm opacity-60">{e.time} · {day.short} campus</span></span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials + staff */}
      <section className="px-5 pb-24 md:px-12">
        <div className="mx-auto max-w-4xl rounded-[2rem] px-6 py-16 text-center text-white md:px-16" style={{ background: INK }}>
          <p className="m-0 font-[family-name:var(--font-display)] text-6xl leading-none" style={{ color: TEAL }}>“</p>
          <div className="relative mx-auto min-h-[10rem] max-w-2xl">
            {day.testimonials.map((t, i) => (
              <figure key={t.name} className="absolute inset-0 m-0 transition-all duration-700" style={{ opacity: i === quote ? 1 : 0, transform: i === quote ? "none" : "translateY(14px)" }}>
                <blockquote className="m-0 font-[family-name:var(--font-display)] text-[clamp(1.4rem,3vw,2.2rem)] leading-snug font-extrabold tracking-[-0.03em]">{t.quote}</blockquote>
                <figcaption className="mt-5 text-sm opacity-70">{t.name} · {t.role}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-6 flex justify-center gap-2">{day.testimonials.map((t, i) => <span key={t.name} className="h-1.5 rounded-full transition-all" style={{ width: i === quote ? 28 : 8, background: i === quote ? TEAL : "#ffffff44" }} />)}</div>
        </div>
        <div className="mx-auto mt-16 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {day.staff.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.08}>
              <div className="sp-card flex items-center gap-4 rounded-2xl bg-white p-5" style={{ boxShadow: `0 0 0 1px ${LINE}` }}>
                <span className="grid size-14 shrink-0 place-items-center rounded-full font-[family-name:var(--font-display)] font-extrabold text-white" style={{ background: [BLUE, TEAL, SUN, INK][i] }}>{s.name.split(" ").slice(-2).map((w) => w[0]).join("")}</span>
                <span><span className="block font-[family-name:var(--font-display)] font-extrabold tracking-[-0.02em]">{s.name}</span><span className="text-sm opacity-60">{s.role}</span></span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Admissions */}
      <section id="sp-admissions" className="px-5 py-24 md:px-12" style={{ background: "white" }}>
        <div className="mx-auto max-w-6xl">
          <Reveal><Eyebrow>Admissions</Eyebrow><h2 className="m-0 mt-5 max-w-2xl font-[family-name:var(--font-display)] text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1] font-extrabold tracking-[-0.05em]">Joining us takes four simple steps</h2></Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {day.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1}>
                <div className="relative h-full rounded-3xl p-7" style={{ background: BG }}>
                  <span className="font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em]" style={{ color: [BLUE, TEAL, SUN, INK][i] }}>0{i + 1}</span>
                  <h3 className="m-0 mt-4 font-[family-name:var(--font-display)] text-xl font-extrabold tracking-[-0.03em]">{s.title}</h3>
                  <p className="m-0 mt-2 text-sm leading-relaxed opacity-70">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <Reveal from="left">
              <h3 className="m-0 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-[-0.03em]">Indicative tuition</h3>
              <div className="mt-5 overflow-hidden rounded-3xl" style={{ boxShadow: `0 0 0 1px ${LINE}` }}>
                {day.fees.map((f, i) => (
                  <div key={f.stage} className="flex items-center justify-between px-6 py-4" style={{ background: i % 2 ? BG : "white" }}>
                    <span><span className="block font-medium">{f.stage}</span><span className="text-xs opacity-55">{f.range}</span></span>
                    <span className="text-right"><span className="block font-[family-name:var(--font-display)] text-lg font-extrabold">{f.fee}</span><span className="text-xs opacity-55">{f.note}</span></span>
                  </div>
                ))}
              </div>
              <p className="m-0 mt-3 text-xs opacity-55">Sample figures. Sibling discounts and scholarships available.</p>
            </Reveal>
            <Reveal from="right">
              <form onSubmit={submit} className="grid gap-4 rounded-3xl p-7" style={{ background: INK, color: "white" }}>
                <h3 className="m-0 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-[-0.03em]">Request a prospectus or tour</h3>
                {sent ? (
                  <p className="sp-fade m-0 rounded-2xl p-5 text-lg" style={{ background: "#ffffff14" }}>Thank you, {sent}. Our admissions team will be in touch within one working day.</p>
                ) : (
                  <>
                    <input name="parent" required placeholder="Parent / guardian name" className="rounded-xl border-0 px-4 py-3.5 text-base outline-none" style={{ background: "#ffffff14", color: "white" }} />
                    <input name="email" type="email" required placeholder="Email address" className="rounded-xl border-0 px-4 py-3.5 text-base outline-none" style={{ background: "#ffffff14", color: "white" }} />
                    <select name="stage" defaultValue="" className="rounded-xl border-0 px-4 py-3.5 text-base outline-none" style={{ background: "#ffffff14", color: "white" }}>
                      <option value="" disabled>Interested stage</option>
                      {day.programmes.map((p) => <option key={p.title} value={p.title} style={{ color: INK }}>{p.title} · {p.range}</option>)}
                    </select>
                    <button type="submit" className="sp-btn cursor-pointer rounded-full border-0 px-7 py-4 font-[family-name:var(--font-ui)] text-base font-medium" style={{ background: TEAL, color: INK }}>Send enquiry</button>
                  </>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-24 md:px-12">
        <div className="mx-auto max-w-3xl">
          <Reveal><Eyebrow>FAQ</Eyebrow><h2 className="m-0 mt-5 font-[family-name:var(--font-display)] text-[clamp(2.2rem,4.6vw,3.4rem)] leading-[1] font-extrabold tracking-[-0.05em]">Questions, answered</h2></Reveal>
          <div className="mt-10 grid gap-3">
            {day.faqs.map((f, i) => (
              <div key={f.q} className="rounded-2xl bg-white" style={{ boxShadow: `0 0 0 1px ${LINE}` }}>
                <button type="button" onClick={() => setFaq(faq === i ? null : i)} className="flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-6 py-5 text-left font-[family-name:var(--font-display)] text-lg font-extrabold tracking-[-0.02em]" style={{ color: INK }}>
                  {f.q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full text-lg text-white transition-transform" style={{ background: BLUE, transform: faq === i ? "rotate(45deg)" : "none" }}>+</span>
                </button>
                <div className={`sp-faq ${faq === i ? "open" : ""}`}><div><p className="m-0 px-6 pb-5 leading-relaxed opacity-70">{f.a}</p></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-5 py-14 md:px-12" style={{ background: INK, color: "white" }}>
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="m-0 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-[-0.04em]">{day.name}</p>
            <p className="m-0 mt-3 max-w-sm text-sm leading-relaxed opacity-65">{day.motto} Building confident, curious, kind young people since {day.founded}.</p>
          </div>
          <div className="text-sm leading-loose opacity-80">
            <p className="m-0 font-medium" style={{ color: TEAL }}>Visit</p>
            <p className="m-0">{day.address}</p>
            <p className="m-0">{day.hours}</p>
          </div>
          <div className="text-sm leading-loose opacity-80">
            <p className="m-0 font-medium" style={{ color: TEAL }}>Contact</p>
            <p className="m-0">{day.phone}</p>
            <p className="m-0">{day.email}</p>
          </div>
        </div>
        <p className="m-0 mt-10 text-center text-xs opacity-45">© {year ?? ""} {day.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}

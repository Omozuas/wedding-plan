"use client";

import Link from "next/link";

const families: {
  href: string;
  family: string;
  name: string;
  line: string;
  note: string;
  photo: string;
  delay: string;
}[] = [
  {
    href: "/classic/nigerian",
    family: "Classic",
    name: "Eko",
    line: "Nigerian classic",
    note: "Script, navy, and a wax seal",
    photo: "/photos/story-4.jpg",
    delay: "0.05s",
  },
  {
    href: "/hubble/nigerian",
    family: "Hubble",
    name: "Victoria",
    line: "Nigerian harbour",
    note: "Editorial type and a harbour evening",
    photo: "/photos/story-2.jpg",
    delay: "0.16s",
  },
  {
    href: "/modern/nigerian",
    family: "Modern",
    name: "Marina",
    line: "Nigerian modern",
    note: "Black, cream, and a moving portrait",
    photo: "/photos/story-4.jpg",
    delay: "0.28s",
  },
  {
    href: "/genz/nigerian",
    family: "Gen Z",
    name: "Owambe",
    line: "Nigerian story",
    note: "A story you tap through",
    photo: "/photos/story-2.jpg",
    delay: "0.4s",
  },
];

function Actions({ href, tone }: { href: string; tone: "navy" | "gold" | "cream" | "story" }) {
  const ghost =
    tone === "navy"
      ? "border border-[#16356e] bg-transparent text-[#16356e]"
      : tone === "gold"
        ? "border border-[#e6d3a4] bg-transparent text-[#e6d3a4]"
        : tone === "story"
          ? "border border-white/20 bg-white/10 text-white"
          : "border border-white/25 bg-transparent text-white";
  const solid =
    tone === "navy"
      ? "border-0 bg-[#16356e] text-[#f7f3ea]"
      : tone === "gold"
        ? "border-0 bg-[#e6d3a4] text-[#0c2348]"
        : tone === "story"
          ? "border-0 bg-[#e4c36a] text-[#111]"
          : "border-0 bg-white text-[#121212]";

  return (
    <div className="grid grid-cols-2 gap-2">
      <Link
        href={href}
        className={`rounded-full px-3 py-3 text-center font-[family-name:var(--font-ui)] text-[0.72rem] font-medium tracking-[0.08em] uppercase no-underline ${ghost}`}
      >
        View demo
      </Link>
      <Link
        href={href}
        className={`rounded-full px-3 py-3 text-center font-[family-name:var(--font-ui)] text-[0.72rem] font-semibold tracking-[0.08em] uppercase no-underline ${solid}`}
      >
        Use template
      </Link>
    </div>
  );
}

export function TemplatePicker() {
  return (
    <main className="min-h-dvh bg-[#efeae2] px-5 py-14 text-[#121212]">
      <div className="mx-auto max-w-[28rem]">
        <p className="m-0 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.32em] text-[#9a7b45] uppercase">Adaeze &amp; Emeka</p>
        <h1 className="m-0 mt-3 max-w-[10ch] font-[family-name:var(--font-display)] text-[clamp(3rem,12vw,4.6rem)] leading-[0.88] font-extrabold tracking-[-0.05em]">
          Select a template
        </h1>
        <div className="mt-12 grid gap-12">
          <section className="motion-reduce:animate-none" style={{ animation: "picker-in 0.8s ease 0.02s both" }}>
            <h2 className="m-0 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">
              Client
            </h2>
            <ClientCard
              href="/clients/racheal-daniel"
              name="Judah & Seyifunmi"
              kind="Sage · Wedding"
              note="Sky-blue scroll welcome with parting veils"
              photo="/photos/racheal-daniel/photo-5.jpg"
              focus="center 28%"
            />
            <ClientCard
              href="/clients/grace-tabiowo"
              name="Mrs Grace Tabiowo"
              kind="Ivory · Birthday"
              note="Gold-on-ink eightieth celebration"
              photo="/photos/grace-tabiowo/photo-9.jpg"
              focus="center 22%"
            />
          </section>

          <section className="motion-reduce:animate-none" style={{ animation: "picker-in 0.8s ease 0.08s both" }}>
            <h2 className="m-0 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">
              Birthday
            </h2>
            <IvoryCard />
          </section>

          <section className="motion-reduce:animate-none" style={{ animation: "picker-in 0.8s ease 0.1s both" }}>
            <h2 className="m-0 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">
              School
            </h2>
            <SchoolCard
              href="/school/crest"
              name="Crest"
              kind="School · Heritage & prestige"
              note="Gates open on a gold-and-navy campus story"
              photo="/photos/school/campus.jpg"
              bg="#0b1f3a"
              accent="#c9a45c"
              fg="#f6f1e7"
              serif
            />
            <SchoolCard
              href="/school/spark"
              name="Spark"
              kind="School · Modern & professional"
              note="Photo-wipe intro, interactive programmes, admissions flow"
              photo="/photos/school/lab.jpg"
              bg="#0d1530"
              accent="#00c2a8"
              fg="#ffffff"
            />
            <SchoolCard
              href="/school/bloom"
              name="Bloom"
              kind="School · Playful nursery & primary"
              note="Bursting blobs, bouncy type, polaroid snapshots"
              photo="/photos/school/art.jpg"
              bg="#fff8ee"
              accent="#ff6b5b"
              fg="#2b2350"
            />
          </section>

          {families.map((family) => (
            <section
              key={family.href}
              className="motion-reduce:animate-none"
              style={{ animation: `picker-in 0.8s ease ${family.delay} both` }}
            >
              <h2 className="m-0 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">{family.family}</h2>
              {family.href === "/classic/nigerian" && (
                <>
                  <ClassicCard family={family} />
                  <CanadianCard />
                  <SaltlineCard />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">Mexican</p>
                  <SoleraCard />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">Spanish</p>
                  <AzaharCard />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">Afro-American</p>
                  <LegacyCard />
                  <CovenantCard />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">UK Black</p>
                  <VestryCard />
                </>
              )}
              {family.href === "/hubble/nigerian" && (
                <>
                  <HarbourCard family={family} />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">Canadian</p>
                  <NorthlightCard />
                  <GoldhourCard />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">Mexican</p>
                  <MiradorCard />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">Spanish</p>
                  <DuendeCard />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">Afro-American</p>
                  <SageCard />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">UK Black</p>
                  <EllingtonCard />
                </>
              )}
              {family.href === "/modern/nigerian" && (
                <>
                  <ModernCard family={family} />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">Canadian</p>
                  <StarfallCard />
                  <FlurryCard />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">Mexican</p>
                  <FandangoCard />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">Spanish</p>
                  <CompasCard />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">Afro-American</p>
                  <StrideCard />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">UK Black</p>
                  <MonarchCard />
                </>
              )}
              {family.href === "/genz/nigerian" && (
                <>
                  <GenZCard family={family} />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">Canadian</p>
                  <PlungeCard />
                  <RippleCard />
                  <ShutterCard />
                  <KindlingCard />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">Mexican</p>
                  <PaseoCard />
                  <TalaveraCard />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">Spanish</p>
                  <VelaCard />
                  <JaleoCard />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">Afro-American</p>
                  <SkyburstCard />
                  <SecondlineCard />
                  <p className="m-0 mt-10 font-[family-name:var(--font-ui)] text-[0.72rem] tracking-[0.28em] text-[#9a7b45] uppercase">UK Black</p>
                  <BasslineCard />
                  <NottingCard />
                </>
              )}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

type CardProps = {
  family: (typeof families)[number];
};

function ClientCard({
  href,
  name,
  kind,
  note,
  photo,
  focus,
}: {
  href: string;
  name: string;
  kind: string;
  note: string;
  photo: string;
  focus: string;
}) {
  return (
    <article className="mt-3 overflow-hidden rounded-[1.4rem] bg-[#16120e] text-[#f6efe6] shadow-[0_18px_40px_rgba(22,18,14,0.28)]">
      <div className="relative h-56 overflow-hidden">
        <img
          src={photo}
          alt={name}
          className="size-full object-cover motion-safe:animate-[picker-ken_16s_ease-in-out_infinite_alternate] motion-reduce:animate-none"
          style={{ objectPosition: focus }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#16120e] via-[#16120e]/25 to-transparent" />
      </div>
      <div className="px-5 pt-1 pb-5">
        <h3 className="m-0 font-[family-name:var(--font-serif)] text-[clamp(2.2rem,8vw,3.2rem)] leading-[0.95]">{name}</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#d4b57a] uppercase">
          {kind}
        </p>
        <p className="m-0 mt-2 font-[family-name:var(--font-serif)] text-lg text-[#f6efe6]/75">{note}</p>
        <div className="mt-5">
          <Actions href={href} tone="gold" />
        </div>
      </div>
    </article>
  );
}

function SchoolCard({
  href,
  name,
  kind,
  note,
  photo,
  bg,
  accent,
  fg,
  serif = false,
}: {
  href: string;
  name: string;
  kind: string;
  note: string;
  photo: string;
  bg: string;
  accent: string;
  fg: string;
  serif?: boolean;
}) {
  return (
    <article className="mt-3 overflow-hidden rounded-[1.4rem] shadow-[0_18px_40px_rgba(0,0,0,0.22)]" style={{ background: bg, color: fg }}>
      <div className="relative h-56 overflow-hidden">
        <img
          src={photo}
          alt={`${name} school template`}
          className="size-full object-cover motion-safe:animate-[picker-ken_16s_ease-in-out_infinite_alternate] motion-reduce:animate-none"
        />
        <div className="absolute inset-0" style={{ background: `linear-gradient(transparent 30%, ${bg})` }} />
      </div>
      <div className="px-5 pt-1 pb-5">
        <h3
          className={`m-0 text-5xl leading-none ${
            serif ? "font-[family-name:var(--font-serif)]" : "font-[family-name:var(--font-display)] font-extrabold tracking-[-0.05em]"
          }`}
          style={{ color: accent }}
        >
          {name}
        </h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] uppercase" style={{ color: accent }}>
          {kind}
        </p>
        <p className="m-0 mt-2 text-lg opacity-80">{note}</p>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <Link
            href={href}
            className="rounded-full border px-3 py-3 text-center font-[family-name:var(--font-ui)] text-[0.72rem] font-medium tracking-[0.08em] uppercase no-underline"
            style={{ borderColor: accent, color: fg }}
          >
            View demo
          </Link>
          <Link
            href={href}
            className="rounded-full px-3 py-3 text-center font-[family-name:var(--font-ui)] text-[0.72rem] font-semibold tracking-[0.08em] uppercase no-underline"
            style={{ background: accent, color: bg }}
          >
            Use template
          </Link>
        </div>
      </div>
    </article>
  );
}

function IvoryCard() {
  return (
    <article className="mt-3 overflow-hidden rounded-[1.4rem] bg-[#0f0c08] text-[#f7f0e4] shadow-[0_18px_40px_rgba(15,12,8,0.4)]">
      <div className="relative h-56 overflow-hidden">
        <img
          src="/photos/florals.jpg"
          alt="Ivory birthday template"
          className="size-full object-cover object-[center_35%] brightness-75 motion-safe:animate-[picker-ken_16s_ease-in-out_infinite_alternate] motion-reduce:animate-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0c08] via-transparent to-[#0f0c08]/45" />
        <span className="absolute top-5 left-5 border border-[#d4b57a]/55 px-3 py-1 font-[family-name:var(--font-ui)] text-[0.62rem] tracking-[0.24em] text-[#d4b57a] uppercase">
          Birthday
        </span>
      </div>
      <div className="px-5 pt-2 pb-5">
        <h3 className="m-0 font-[family-name:var(--font-serif)] text-5xl leading-none text-[#d4b57a]">Ivory</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#d4b57a] uppercase">
          Birthday · Celebration
        </p>
        <p className="m-0 mt-2 font-[family-name:var(--font-serif)] text-lg text-[#f7f0e4]/80">
          Scroll welcome, gold accents, and an intimate dinner invite
        </p>
        <div className="mt-5">
          <Actions href="/birthday/ivory" tone="gold" />
        </div>
      </div>
    </article>
  );
}

function CouplePhoto({ src, className }: { src: string; className: string }) {
  return (
    <img
      src={src}
      alt="Adaeze and Emeka"
      className={`motion-safe:animate-[picker-ken_16s_ease-in-out_infinite_alternate] motion-reduce:animate-none ${className}`}
    />
  );
}

function ClassicCard({ family }: CardProps) {
  return (
    <article className="mt-3 rounded-[1.6rem] bg-[#f7f3ea] px-5 pt-6 pb-5 shadow-[0_18px_40px_rgba(22,53,110,0.12)] ring-1 ring-[#16356e]/15">
      <div className="relative mx-auto w-[78%] overflow-hidden rounded-[8rem] border border-[#16356e]/25 bg-[#16356e]">
        <CouplePhoto src={family.photo} className="aspect-[3/4] w-full object-cover object-[center_18%]" />
        <span className="absolute bottom-4 left-1/2 grid size-14 -translate-x-1/2 place-items-center rounded-full border border-[#e6d3a4] bg-[#9a1b2e] font-[family-name:var(--font-script)] text-lg text-[#f7f3ea] shadow-[0_8px_18px_rgba(0,0,0,0.25)] motion-safe:animate-[picker-seal_2.8s_ease-in-out_infinite] motion-reduce:animate-none">
          A·E
        </span>
      </div>
      <h3 className="m-0 mt-5 text-center font-[family-name:var(--font-script)] text-6xl leading-none text-[#16356e]">{family.name}</h3>
      <p className="m-0 mt-2 text-center font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#9a7b45] uppercase">{family.line}</p>
      <p className="m-0 mt-2 text-center font-[family-name:var(--font-serif)] text-lg text-[#16356e]/80">{family.note}</p>
      <div className="mt-5">
        <Actions href={family.href} tone="navy" />
      </div>
    </article>
  );
}

function CanadianCard() {
  return (
    <article className="mt-4 rounded-[1.6rem] bg-[#f4f1ea] px-5 pt-6 pb-5 shadow-[0_18px_40px_rgba(28,58,46,0.16)] ring-1 ring-[#1c3a2e]/15">
      <div className="relative mx-auto w-[78%] overflow-hidden rounded-[8rem] border border-[#1c3a2e]/20 bg-[#1c3a2e]">
        <img
          src="/photos/couple.jpg"
          alt="Claire and Thomas at the lake"
          className="aspect-[3/4] w-full object-cover object-[center_30%] motion-safe:animate-[picker-ken_16s_ease-in-out_infinite_alternate] motion-reduce:animate-none"
        />
        <span className="absolute bottom-4 left-1/2 grid size-14 -translate-x-1/2 place-items-center rounded-full border border-[#e6c27a] bg-[#8d3b24] font-[family-name:var(--font-serif)] text-sm tracking-[0.08em] text-[#f7f4ee] motion-safe:animate-[picker-seal_2.8s_ease-in-out_infinite] motion-reduce:animate-none">
          C·T
        </span>
      </div>
      <h3 className="m-0 mt-5 text-center font-[family-name:var(--font-script)] text-6xl leading-none text-[#1c3a2e]">Canadian</h3>
      <p className="m-0 mt-2 text-center font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#8d5a2b] uppercase">Classic · Muskoka</p>
      <p className="m-0 mt-2 text-center font-[family-name:var(--font-serif)] text-lg text-[#1c3a2e]/80">Lake light, maple, and autumn gold</p>
      <div className="mt-5">
        <Actions href="/classic/canadian" tone="navy" />
      </div>
    </article>
  );
}

function SaltlineCard() {
  return (
    <article className="mt-4 rounded-[1.6rem] bg-[#10241e] px-5 pt-6 pb-5 text-[#e7efe9] shadow-[0_18px_40px_rgba(16,36,30,0.28)]">
      <div className="relative mx-auto w-[78%] overflow-hidden rounded-[1.2rem] bg-[#1a463b]">
        <img
          src="/photos/walk.jpg"
          alt="Elise and Jonah on the path"
          className="aspect-[3/4] w-full object-cover object-[center_30%] motion-safe:animate-[picker-ken_16s_ease-in-out_infinite_alternate] motion-reduce:animate-none"
        />
        <span className="absolute bottom-4 left-1/2 grid size-14 -translate-x-1/2 place-items-center rounded-full bg-[#d85a3a] font-[family-name:var(--font-display)] text-sm font-extrabold text-[#fff6ef] motion-safe:animate-[picker-seal_2.8s_ease-in-out_infinite] motion-reduce:animate-none">
          E·J
        </span>
      </div>
      <h3 className="m-0 mt-5 text-center font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-tight">Saltline</h3>
      <p className="m-0 mt-2 text-center font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#e7b2a4] uppercase">Classic · Bowen Island</p>
      <p className="m-0 mt-2 text-center font-[family-name:var(--font-serif)] text-lg text-[#e7efe9]/80">A letter from the 4:40 sailing</p>
      <div className="mt-5">
        <Actions href="/classic/canadian/saltline" tone="cream" />
      </div>
    </article>
  );
}

function NorthlightCard() {
  return (
    <article className="mt-3 overflow-hidden rounded-[1.4rem] bg-[#070b0a] text-[#efe6d6] shadow-[0_18px_40px_rgba(0,0,0,0.28)]">
      <div className="relative h-64 overflow-hidden">
        <img src="/photos/walk.jpg" alt="The shore at Cedar Point" className="size-full object-cover object-[center_40%] motion-safe:animate-[picker-ken_16s_ease-in-out_infinite_alternate] motion-reduce:animate-none" style={{ clipPath: "inset(0 62% 0 8%)" }} />
        <span className="pointer-events-none absolute inset-y-0 left-[8%] w-[30%] bg-[linear-gradient(90deg,transparent,rgba(231,161,90,0.35),transparent)]" />
      </div>
      <div className="px-5 pt-4 pb-5">
        <h3 className="m-0 font-[family-name:var(--font-serif)] text-5xl leading-none font-medium">Northlight</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#e7a15a] uppercase">Hubble · Lake Rosseau</p>
        <p className="m-0 mt-2 font-[family-name:var(--font-serif)] text-lg text-[#efe6d6]/75">A slit of light across the bay</p>
        <div className="mt-5">
          <Actions href="/hubble/canadian/northlight" tone="gold" />
        </div>
      </div>
    </article>
  );
}

function GoldhourCard() {
  return (
    <article className="mt-4 overflow-hidden rounded-[1.6rem] bg-[#f3e2cf] text-[#1e3328] shadow-[0_18px_40px_rgba(196,106,69,0.18)]">
      <div className="relative h-64 overflow-hidden">
        <img src="/photos/couple.jpg" alt="Claire and Thomas in the afternoon" className="size-full object-cover object-[center_30%] motion-safe:animate-[picker-ken_16s_ease-in-out_infinite_alternate] motion-reduce:animate-none" />
        <span className="absolute bottom-4 left-6 size-16 rounded-full bg-[radial-gradient(circle_at_40%_40%,#fff1c9,#e7a15a_55%,#c46a45)]" />
      </div>
      <div className="px-5 pt-4 pb-5">
        <h3 className="m-0 font-[family-name:var(--font-serif)] text-5xl leading-none italic">Goldhour</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#c46a45] uppercase">Hubble · Cedar Point</p>
        <p className="m-0 mt-2 font-[family-name:var(--font-serif)] text-lg">The afternoon opens on the dock</p>
        <div className="mt-5">
          <Actions href="/hubble/canadian/goldhour" tone="navy" />
        </div>
      </div>
    </article>
  );
}

function HarbourCard({ family }: CardProps) {
  return (
    <article className="relative mt-3 overflow-hidden rounded-[1.4rem] bg-[#0c2348] text-[#f7f3ea] shadow-[0_18px_40px_rgba(12,35,72,0.28)]">
      <div className="relative h-72 overflow-hidden">
        <CouplePhoto src={family.photo} className="size-full object-cover object-[center_15%]" />
        <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-[linear-gradient(90deg,transparent,rgba(230,211,164,0.45),transparent)] motion-safe:animate-[picker-sweep_4.2s_ease-in-out_infinite] motion-reduce:animate-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c2348] via-[#0c2348]/15 to-transparent" />
      </div>
      <div className="px-5 pt-1 pb-5">
        <p className="m-0 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.28em] text-[#e6d3a4] uppercase">A letter from Lagos</p>
        <h3 className="m-0 mt-1 font-[family-name:var(--font-serif)] text-6xl leading-none font-medium">{family.name}</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#e6d3a4] uppercase">{family.line}</p>
        <p className="m-0 mt-2 font-[family-name:var(--font-serif)] text-lg text-white/75">{family.note}</p>
        <div className="mt-5">
          <Actions href={family.href} tone="gold" />
        </div>
      </div>
    </article>
  );
}

function StarfallCard() {
  return (
    <article className="mt-3 overflow-hidden rounded-[1.4rem] bg-[#07091c] text-[#f4f7ff] shadow-[0_18px_40px_rgba(0,0,0,0.32)]">
      <div className="relative h-64 overflow-hidden">
        <img src="/photos/couple.jpg" alt="Claire and Thomas at dusk" className="size-full object-cover object-[center_30%] brightness-75 motion-safe:animate-[picker-ken_16s_ease-in-out_infinite_alternate] motion-reduce:animate-none" />
        <span className="absolute top-8 left-[18%] size-2 rounded-full bg-[#ffcf70] shadow-[0_0_16px_6px_rgba(255,207,112,0.75)] motion-safe:animate-[picker-seal_2.4s_ease-in-out_infinite] motion-reduce:animate-none" />
        <span className="absolute top-16 right-[22%] size-1.5 rounded-full bg-[#ff5a7a] shadow-[0_0_14px_5px_rgba(255,90,122,0.7)] motion-safe:animate-[picker-seal_2.8s_ease-in-out_infinite] motion-reduce:animate-none" />
        <span className="absolute top-10 left-[48%] size-1.5 rounded-full bg-[#d7f6ff] shadow-[0_0_14px_5px_rgba(215,246,255,0.7)] motion-safe:animate-[picker-seal_3.1s_ease-in-out_infinite] motion-reduce:animate-none" />
      </div>
      <div className="px-5 pt-4 pb-5">
        <h3 className="m-0 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em]">Starfall</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#ffcf70] uppercase">Modern · Lake Rosseau</p>
        <p className="m-0 mt-2 font-[family-name:var(--font-ui)] text-sm text-white/70">Fireworks over the bay</p>
        <div className="mt-5">
          <Actions href="/modern/canadian/starfall" tone="cream" />
        </div>
      </div>
    </article>
  );
}

function FlurryCard() {
  return (
    <article className="relative mt-4 overflow-hidden rounded-[1.6rem] bg-[#f6f3ec] px-5 pt-6 pb-5 text-[#141414] shadow-[0_18px_40px_rgba(36,87,255,0.12)] ring-1 ring-[#141414]/10">
      <span className="absolute top-4 left-4 size-3 rotate-12 bg-[#2457ff]" />
      <span className="absolute top-8 right-8 size-2 rounded-full bg-[#ff4d3a]" />
      <span className="absolute top-14 right-5 h-2 w-4 -rotate-6 bg-[#ffe14a]" />
      <div className="overflow-hidden rounded-[1rem]">
        <img src="/photos/bouquet.jpg" alt="The bouquet" className="aspect-[4/5] w-full object-cover motion-safe:animate-[picker-ken_16s_ease-in-out_infinite_alternate] motion-reduce:animate-none" />
      </div>
      <h3 className="m-0 mt-5 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em] text-[#2457ff]">Flurry</h3>
      <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#ff4d3a] uppercase">Modern · Cedar Point</p>
      <p className="m-0 mt-2 font-[family-name:var(--font-ui)] text-sm text-[#141414]/70">A burst of colour, then the day</p>
      <div className="mt-5">
        <Actions href="/modern/canadian/flurry" tone="navy" />
      </div>
    </article>
  );
}

function ModernCard({ family }: CardProps) {
  return (
    <article className="mt-3 rounded-[1.6rem] bg-[#121212] px-5 py-5 text-white shadow-[0_18px_40px_rgba(0,0,0,0.28)]">
      <div className="relative">
        <span className="pointer-events-none absolute top-3 left-3 z-[1] size-5 border-t border-l border-[#e6d3a4]" />
        <span className="pointer-events-none absolute top-3 right-3 z-[1] size-5 border-t border-r border-[#e6d3a4]" />
        <span className="pointer-events-none absolute bottom-3 left-3 z-[1] size-5 border-b border-l border-[#e6d3a4]" />
        <span className="pointer-events-none absolute right-3 bottom-3 z-[1] size-5 border-r border-b border-[#e6d3a4]" />
        <div className="overflow-hidden">
          <CouplePhoto src={family.photo} className="aspect-[4/5] w-full object-cover object-[center_18%]" />
        </div>
      </div>
      <h3 className="m-0 mt-5 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em]">{family.name}</h3>
      <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#e6d3a4] uppercase">{family.line}</p>
      <p className="m-0 mt-2 font-[family-name:var(--font-ui)] text-sm text-white/65">{family.note}</p>
      <div className="mt-5">
        <Actions href={family.href} tone="cream" />
      </div>
    </article>
  );
}

function PlungeCard() {
  return (
    <article className="mt-3 overflow-hidden rounded-[1.4rem] bg-[#090909] text-[#f6f6f1] shadow-[0_18px_40px_rgba(0,0,0,0.32)]">
      <div className="relative h-64 overflow-hidden [perspective:600px]">
        <img src="/photos/couple.jpg" alt="Claire and Thomas at the lake" className="absolute top-[12%] left-[14%] h-[70%] w-[72%] object-cover object-[center_30%] shadow-[0_18px_40px_rgba(0,0,0,0.45)]" style={{ transform: "translateZ(40px) rotateX(8deg)" }} />
      </div>
      <div className="px-5 pt-4 pb-5">
        <h3 className="m-0 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em]">Plunge</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#e8ff47] uppercase">Gen Z · Lake Rosseau</p>
        <p className="m-0 mt-2 text-sm text-white/70">Fall through the day to the dock</p>
        <div className="mt-5">
          <Actions href="/genz/canadian/plunge" tone="story" />
        </div>
      </div>
    </article>
  );
}

function RippleCard() {
  return (
    <article className="mt-4 overflow-hidden rounded-[1.8rem] bg-[#04141a] px-5 pt-6 pb-5 text-[#e9fff8] shadow-[0_18px_40px_rgba(4,20,26,0.35)]">
      <div className="relative mx-auto aspect-square w-[78%] overflow-hidden rounded-full">
        <img src="/photos/walk.jpg" alt="Claire and Thomas by the water" className="size-full object-cover object-[center_30%]" />
        <span className="pointer-events-none absolute top-1/2 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#7dffe4]" />
      </div>
      <h3 className="m-0 mt-5 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em] text-[#7dffe4]">Ripple</h3>
      <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#7dffe4] uppercase">Gen Z · Cedar Point</p>
      <p className="m-0 mt-2 text-sm text-[#e9fff8]/75">The lake clears, one ring at a time</p>
      <div className="mt-5">
        <Actions href="/genz/canadian/ripple" tone="story" />
      </div>
    </article>
  );
}

function ShutterCard() {
  return (
    <article className="mt-4 overflow-hidden rounded-[1.2rem] bg-white text-[#111] shadow-[0_18px_40px_rgba(0,0,0,0.12)] ring-1 ring-black/10">
      <div className="relative h-56 overflow-hidden">
        <img src="/photos/couple.jpg" alt="Claire and Thomas" className="size-full object-cover object-[center_30%]" />
        <span className="absolute inset-x-0 top-0 h-1/2 origin-top bg-black/80" />
      </div>
      <div className="px-5 pt-4 pb-5">
        <h3 className="m-0 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.06em]">Shutter</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#ff2f86] uppercase">Gen Z · Four o&apos;clock</p>
        <p className="m-0 mt-2 text-sm text-[#111]/70">Hard cuts, then the frame holds</p>
        <div className="mt-5">
          <Actions href="/genz/canadian/shutter" tone="navy" />
        </div>
      </div>
    </article>
  );
}

function KindlingCard() {
  return (
    <article className="mt-4 overflow-hidden rounded-[1.6rem] bg-[#1a120e] text-[#f6efe6] shadow-[0_18px_40px_rgba(26,18,14,0.4)]">
      <div className="relative h-56 overflow-hidden">
        <img src="/photos/walk.jpg" alt="Claire and Thomas by the water" className="size-full object-cover object-[center_40%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a120e] via-transparent to-transparent" />
      </div>
      <div className="px-5 pt-2 pb-5">
        <h3 className="m-0 font-[family-name:var(--font-script)] text-6xl leading-none text-[#ff9a4a]">Kindling</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#ffd7b0] uppercase">Gen Z · Lake Rosseau</p>
        <p className="m-0 mt-2 text-sm text-[#f6efe6]/75">Dusk on the dock, one lantern at a time</p>
        <div className="mt-5">
          <Actions href="/genz/canadian/kindling" tone="gold" />
        </div>
      </div>
    </article>
  );
}

function SoleraCard() {
  return (
    <article className="mt-3 rounded-[1.6rem] bg-[#f3eadc] px-5 pt-6 pb-5 text-[#2c1812] shadow-[0_18px_40px_rgba(156,66,32,0.16)] ring-1 ring-[#9c4220]/20">
      <div className="relative mx-auto w-[70%] overflow-hidden rounded-full border-8 border-[#f7f1e6] shadow-[0_0_0_1px_#b8893d]">
        <img src="/photos/couple.jpg" alt="Claire and Thomas at the lake" className="aspect-square w-full object-cover object-[center_30%]" />
      </div>
      <h3 className="m-0 mt-5 text-center font-[family-name:var(--font-serif)] text-5xl leading-none">Solera</h3>
      <p className="m-0 mt-3 text-center font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#9c4220] uppercase">Classic · Lake Rosseau</p>
      <p className="m-0 mt-2 text-center font-[family-name:var(--font-serif)] text-lg">A place is set, then the day turns toward you</p>
      <div className="mt-5">
        <Actions href="/classic/mexican/solera" tone="navy" />
      </div>
    </article>
  );
}

function MiradorCard() {
  return (
    <article className="mt-3 overflow-hidden rounded-[1.2rem] bg-[#6b2b22] text-[#f3e7d8] shadow-[0_18px_40px_rgba(107,43,34,0.28)]">
      <div className="px-8 pt-6">
        <div className="overflow-hidden border-8 border-[#f3e7d8]">
          <img src="/photos/walk.jpg" alt="Claire and Thomas by the water" className="aspect-[4/3] w-full object-cover object-[center_40%]" />
          <div className="h-1.5 bg-[#c4375a]" />
        </div>
      </div>
      <div className="px-5 pt-4 pb-5">
        <h3 className="m-0 font-[family-name:var(--font-serif)] text-5xl leading-none">Mirador</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#e7b15a] uppercase">Hubble · Cedar Point</p>
        <p className="m-0 mt-2 font-[family-name:var(--font-serif)] text-lg text-[#f3e7d8]/85">Climb from the courtyard to the view</p>
        <div className="mt-5">
          <Actions href="/hubble/mexican/mirador" tone="gold" />
        </div>
      </div>
    </article>
  );
}

function FandangoCard() {
  return (
    <article className="mt-3 overflow-hidden bg-[#12080c] text-[#fff6ea] shadow-[0_18px_40px_rgba(0,0,0,0.28)]">
      <div className="grid grid-cols-4">
        <img src="/photos/bouquet.jpg" alt="" className="h-16 w-full object-cover" />
        <img src="/photos/walk.jpg" alt="" className="h-16 w-full object-cover" />
        <img src="/photos/kiss.jpg" alt="" className="h-16 w-full object-cover" />
        <img src="/photos/rings.jpg" alt="" className="h-16 w-full object-cover" />
      </div>
      <div className="bg-[#ffb000] px-5 py-4 text-[#12080c]">
        <h3 className="m-0 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em]">Fandango</h3>
      </div>
      <div className="px-5 pt-3 pb-5">
        <p className="m-0 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#ffb000] uppercase">Modern · Four o&apos;clock</p>
        <p className="m-0 mt-2 text-sm text-white/75">Banners drop, then the evening opens</p>
        <div className="mt-5">
          <Actions href="/modern/mexican/fandango" tone="cream" />
        </div>
      </div>
    </article>
  );
}

function PaseoCard() {
  return (
    <article className="mt-3 overflow-hidden rounded-[1.4rem] bg-[#140c10] text-[#f6efe6] shadow-[0_18px_40px_rgba(20,12,16,0.35)]">
      <div className="relative h-52 overflow-hidden">
        <img src="/photos/couple.jpg" alt="Claire and Thomas" className="absolute top-4 left-1/2 h-44 w-36 -translate-x-1/2 object-cover object-[center_30%]" />
        <img src="/photos/bouquet.jpg" alt="" className="absolute top-8 left-4 h-32 w-24 object-cover opacity-80" />
      </div>
      <div className="px-5 pb-5">
        <h3 className="m-0 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em]">Paseo</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#ffb067] uppercase">Gen Z · Lake Rosseau</p>
        <p className="m-0 mt-2 text-sm text-white/70">The evening walks past, then stops with you</p>
        <div className="mt-5">
          <Actions href="/genz/mexican/paseo" tone="story" />
        </div>
      </div>
    </article>
  );
}

function TalaveraCard() {
  return (
    <article className="mt-4 overflow-hidden rounded-[1.2rem] bg-[#f7f1e8] text-[#1c140f] shadow-[0_18px_40px_rgba(20,58,140,0.16)] ring-1 ring-[#143a8c]/15">
      <div className="grid grid-cols-3 gap-1 p-3">
        <img src="/photos/couple.jpg" alt="Claire and Thomas" className="col-span-2 row-span-2 aspect-square h-full w-full object-cover object-[center_30%]" />
        <div className="bg-[#143a8c]" />
        <div className="bg-[#f0a202]" />
      </div>
      <div className="px-5 pb-5">
        <h3 className="m-0 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em] text-[#143a8c]">Talavera</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#d23b6a] uppercase">Gen Z · Cedar Point</p>
        <p className="m-0 mt-2 text-sm">Tiles gather, then the celebration turns</p>
        <div className="mt-5">
          <Actions href="/genz/mexican/talavera" tone="navy" />
        </div>
      </div>
    </article>
  );
}

function AzaharCard() {
  return (
    <article className="mt-3 rounded-[1.6rem] bg-[#f6f1e7] px-5 pt-6 pb-5 text-[#2a241c] shadow-[0_18px_40px_rgba(42,36,28,0.12)] ring-1 ring-[#8a5a18]/20">
      <div className="overflow-hidden">
        <img src="/photos/couple.jpg" alt="Claire and Thomas at the lake" className="aspect-[16/10] w-full object-cover object-[center_30%]" />
      </div>
      <h3 className="m-0 mt-5 text-center font-[family-name:var(--font-serif)] text-5xl leading-none">Azahar</h3>
      <p className="m-0 mt-3 text-center font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#8a5a18] uppercase">Classic · Lake Rosseau</p>
      <p className="m-0 mt-2 text-center font-[family-name:var(--font-serif)] text-lg">The afternoon comes into focus</p>
      <div className="mt-5">
        <Actions href="/classic/spanish/azahar" tone="navy" />
      </div>
    </article>
  );
}

function DuendeCard() {
  return (
    <article className="mt-3 overflow-hidden bg-[#3c1218] text-[#f4efe8] shadow-[0_18px_40px_rgba(60,18,24,0.28)]">
      <img src="/photos/bouquet.jpg" alt="The flowers" className="h-40 w-full object-cover" />
      <div className="px-5 py-5">
        <h3 className="m-0 font-[family-name:var(--font-serif)] text-5xl leading-none">Duende</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#e7c27a] uppercase">Hubble · Cedar Point</p>
        <p className="m-0 mt-2 font-[family-name:var(--font-serif)] text-lg">Pull back from the flowers to the couple</p>
        <div className="mt-5">
          <Actions href="/hubble/spanish/duende" tone="gold" />
        </div>
      </div>
    </article>
  );
}

function LegacyCard() {
  return (
    <article className="mt-3 rounded-[1.6rem] bg-[#1a120e] px-5 pt-6 pb-5 text-[#f4ead8] shadow-[0_18px_40px_rgba(26,18,14,0.28)]">
      <div className="relative mx-auto w-[78%] overflow-hidden border-[10px] border-[#f4ead8]">
        <img src="/photos/couple.jpg" alt="Claire and Thomas at the lake" className="aspect-[3/4] w-full object-cover object-[center_30%]" />
        <span className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#c9a45c] bg-[#8a6a28] font-[family-name:var(--font-serif)] text-sm tracking-[0.08em] text-[#f4ead8]">C·T</span>
      </div>
      <h3 className="m-0 mt-5 text-center font-[family-name:var(--font-serif)] text-5xl leading-none text-[#c9a45c]">Legacy</h3>
      <p className="m-0 mt-3 text-center font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#c9a45c] uppercase">Classic · Lake Rosseau</p>
      <p className="m-0 mt-2 text-center font-[family-name:var(--font-serif)] text-lg">A gold locket opens through the day</p>
      <div className="mt-5">
        <Actions href="/classic/afroamerican/legacy" tone="gold" />
      </div>
    </article>
  );
}

function CovenantCard() {
  return (
    <article className="mt-4 rounded-[1.6rem] bg-[#f7f0e4] px-5 pt-6 pb-5 text-[#2a1a12] shadow-[0_18px_40px_rgba(42,26,18,0.14)] ring-1 ring-[#d4a84b]/25">
      <div className="relative overflow-hidden">
        <img src="/photos/walk.jpg" alt="Claire and Thomas by the water" className="aspect-[16/10] w-full object-cover object-[center_40%]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0_40%,rgba(26,16,12,0.45)_100%)]" />
      </div>
      <h3 className="m-0 mt-5 text-center font-[family-name:var(--font-serif)] text-5xl leading-none">Covenant</h3>
      <p className="m-0 mt-3 text-center font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#8b5a18] uppercase">Classic · Cedar Point</p>
      <p className="m-0 mt-2 text-center font-[family-name:var(--font-serif)] text-lg">Stained light gathers, then the day comes into focus</p>
      <div className="mt-5">
        <Actions href="/classic/afroamerican/covenant" tone="navy" />
      </div>
    </article>
  );
}

function SageCard() {
  return (
    <article className="mt-3 overflow-hidden bg-[#1a2e1c] text-[#f6f0e4] shadow-[0_18px_40px_rgba(26,46,28,0.35)]">
      <div className="relative h-44 overflow-hidden">
        <img src="/photos/florals.jpg" alt="Florals" className="size-full object-cover brightness-75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a2e1c] via-transparent to-[#1a2e1c]/40" />
        <span className="absolute top-6 left-8 size-3 rounded-[60%_40%_55%_45%/55%_45%_60%_40%] bg-[#d4a84b]" />
        <span className="absolute top-14 right-10 size-4 rotate-12 rounded-[60%_40%_55%_45%/55%_45%_60%_40%] bg-[#5f7d4a]" />
      </div>
      <div className="px-5 py-5">
        <h3 className="m-0 font-[family-name:var(--font-serif)] text-5xl leading-none text-[#d4a84b]">Sage</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#d4a84b] uppercase">Hubble · Lake Rosseau</p>
        <p className="m-0 mt-2 font-[family-name:var(--font-serif)] text-lg">Botanical veils part; the gathering begins</p>
        <div className="mt-5">
          <Actions href="/hubble/afroamerican/sage" tone="gold" />
        </div>
      </div>
    </article>
  );
}

function StrideCard() {
  return (
    <article className="mt-3 overflow-hidden bg-[#0d0a08] text-[#f6efe2] shadow-[0_18px_40px_rgba(0,0,0,0.32)]">
      <div className="grid grid-cols-5 gap-px bg-[#c9a227]/40">
        {Array.from({ length: 5 }, (_, index) => (
          <span key={index} className="h-16 bg-[#1a1008]" style={{ height: `${2.2 + (index % 3) * 0.45}rem` }} />
        ))}
      </div>
      <img src="/photos/couple.jpg" alt="Claire and Thomas" className="h-36 w-full object-cover object-[center_30%]" />
      <div className="px-5 py-5">
        <h3 className="m-0 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em] text-[#c9a227]">Stride</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#c9a227] uppercase">Modern · Four o&apos;clock</p>
        <p className="m-0 mt-2 text-sm text-white/75">Piano keys open on the beat, then the couple arrives</p>
        <div className="mt-5">
          <Actions href="/modern/afroamerican/stride" tone="cream" />
        </div>
      </div>
    </article>
  );
}

function CompasCard() {
  return (
    <article className="mt-3 overflow-hidden bg-[#12080c] text-[#f4efe6] shadow-[0_18px_40px_rgba(0,0,0,0.28)]">
      <div className="grid grid-cols-4">
        <span className="h-3 bg-[#9b1d2e]" />
        <span className="h-3 bg-[#e3a008]" />
        <span className="h-3 bg-[#f4efe6]" />
        <span className="h-3 bg-[#9b1d2e]" />
      </div>
      <img src="/photos/couple.jpg" alt="Claire and Thomas" className="h-36 w-full object-cover object-[center_30%]" />
      <div className="px-5 py-5">
        <h3 className="m-0 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em]">Compás</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#e3a008] uppercase">Modern · Four o&apos;clock</p>
        <p className="m-0 mt-2 text-sm text-white/75">The picture assembles on the beat</p>
        <div className="mt-5">
          <Actions href="/modern/spanish/compas" tone="cream" />
        </div>
      </div>
    </article>
  );
}

function VelaCard() {
  return (
    <article className="mt-3 overflow-hidden rounded-[1.4rem] bg-[#100c0a] text-[#f6efe6] shadow-[0_18px_40px_rgba(16,12,10,0.4)]">
      <div className="relative h-48 overflow-hidden">
        <img src="/photos/couple.jpg" alt="Claire and Thomas" className="size-full object-cover object-[center_30%]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0_18%,#100c0a_42%)]" />
      </div>
      <div className="px-5 pb-5">
        <h3 className="m-0 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em] text-[#ffb25a]">Vela</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#ffb25a] uppercase">Gen Z · Lake Rosseau</p>
        <p className="m-0 mt-2 text-sm text-white/70">A pool of light crosses the room</p>
        <div className="mt-5">
          <Actions href="/genz/spanish/vela" tone="story" />
        </div>
      </div>
    </article>
  );
}

function JaleoCard() {
  return (
    <article className="mt-4 overflow-hidden rounded-[1.2rem] bg-[#f7f1ea] text-[#1c1214] shadow-[0_18px_40px_rgba(155,27,48,0.16)]">
      <div className="relative h-44 bg-[#1a1014]">
        <img src="/photos/kiss.jpg" alt="" className="absolute top-6 left-8 h-32 w-24 rotate-[-6deg] object-cover" />
        <img src="/photos/couple.jpg" alt="Claire and Thomas" className="absolute top-4 left-16 h-36 w-28 object-cover shadow-lg" />
      </div>
      <div className="px-5 py-5">
        <h3 className="m-0 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em] text-[#9b1b30]">Jaleo</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#9b1b30] uppercase">Gen Z · Cedar Point</p>
        <p className="m-0 mt-2 text-sm">Prints peel away until the couple remains</p>
        <div className="mt-5">
          <Actions href="/genz/spanish/jaleo" tone="navy" />
        </div>
      </div>
    </article>
  );
}

function SkyburstCard() {
  return (
    <article className="mt-3 overflow-hidden rounded-[1.4rem] bg-[#0a0708] text-[#fff6e8] shadow-[0_18px_40px_rgba(10,7,8,0.45)]">
      <div className="relative h-48 overflow-hidden">
        <img src="/photos/couple.jpg" alt="Claire and Thomas" className="size-full object-cover object-[center_28%] brightness-75" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(240,193,75,0.45),transparent_42%),radial-gradient(circle_at_78%_30%,rgba(226,59,74,0.35),transparent_40%)]" />
        <span className="absolute top-6 left-8 size-2 rounded-full bg-[#f0c14b]" />
        <span className="absolute top-10 right-12 size-3 rounded-full bg-[#e23b4a]" />
        <span className="absolute bottom-16 left-1/2 size-2 rounded-full bg-[#2ecc71]" />
      </div>
      <div className="px-5 pb-5">
        <h3 className="m-0 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em] text-[#f0c14b]">Skyburst</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#e23b4a] uppercase">Gen Z · Lake Rosseau</p>
        <p className="m-0 mt-2 text-sm text-white/70">Photos orbit, then the couple fills the sky</p>
        <div className="mt-5">
          <Actions href="/genz/afroamerican/skyburst" tone="story" />
        </div>
      </div>
    </article>
  );
}

function SecondlineCard() {
  return (
    <article className="mt-4 overflow-hidden rounded-[1.4rem] bg-[#140a18] text-[#f7efe4] shadow-[0_18px_40px_rgba(20,10,24,0.4)]">
      <div className="relative h-48 overflow-hidden bg-[#1c1022]">
        <img src="/photos/walk.jpg" alt="" className="absolute top-5 left-4 h-36 w-28 rotate-[-8deg] border-4 border-[#c9a227] object-cover" />
        <img src="/photos/couple.jpg" alt="Claire and Thomas" className="absolute top-3 left-20 h-40 w-32 rotate-[3deg] border-4 border-[#f7efe4] object-cover object-[center_28%] shadow-lg" />
        <span className="absolute right-6 bottom-8 size-12 rounded-full bg-[conic-gradient(#c9a227_0_25%,#6b2d8b_0_50%,#f7efe4_0_75%,#1a0c14_0)]" />
      </div>
      <div className="px-5 pb-5">
        <h3 className="m-0 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em] text-[#c9a227]">Secondline</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#c9a227] uppercase">Gen Z · Cedar Point</p>
        <p className="m-0 mt-2 text-sm text-white/70">A parade marches past, then stops with the couple</p>
        <div className="mt-5">
          <Actions href="/genz/afroamerican/secondline" tone="gold" />
        </div>
      </div>
    </article>
  );
}

function VestryCard() {
  return (
    <article className="mt-3 rounded-[1.6rem] bg-[#1a1410] px-5 pt-6 pb-5 text-[#f3ebe0] shadow-[0_18px_40px_rgba(26,20,16,0.35)]">
      <div className="relative mx-auto w-[78%] overflow-hidden rounded-[1rem]">
        <img src="/photos/couple.jpg" alt="Claire and Thomas at the lake" className="aspect-[3/4] w-full object-cover object-[center_30%] brightness-75" />
        <span className="absolute bottom-6 left-[18%] h-10 w-1.5 rounded-full bg-[#d4b07a]" />
        <span className="absolute bottom-8 left-[32%] h-12 w-1.5 rounded-full bg-[#d4b07a]" />
        <span className="absolute bottom-5 left-[48%] h-9 w-1.5 rounded-full bg-[#d4b07a]" />
        <span className="absolute top-8 right-8 size-14 overflow-hidden rounded-full border-2 border-[#c9a45c]">
          <img src="/photos/rings.jpg" alt="" className="size-full object-cover" />
        </span>
      </div>
      <h3 className="m-0 mt-5 text-center font-[family-name:var(--font-serif)] text-5xl leading-none text-[#c9a45c]">Vestry</h3>
      <p className="m-0 mt-3 text-center font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#c9a45c] uppercase">Classic · Lake Rosseau</p>
      <p className="m-0 mt-2 text-center font-[family-name:var(--font-serif)] text-lg">Candles light the aisle, then the couple waits</p>
      <div className="mt-5">
        <Actions href="/classic/ukblack/vestry" tone="gold" />
      </div>
    </article>
  );
}

function EllingtonCard() {
  return (
    <article className="mt-3 overflow-hidden bg-[#efe6d6] text-[#1a120e] shadow-[0_18px_40px_rgba(26,18,14,0.16)] ring-1 ring-[#1a120e]/10">
      <div className="relative mx-auto mt-5 grid size-40 place-items-center">
        <span className="absolute size-40 rounded-full border-[10px] border-[#1a120e]" />
        <span className="absolute size-28 overflow-hidden rounded-full border-2 border-[#c9a45c]">
          <img src="/photos/couple.jpg" alt="Claire and Thomas" className="size-full object-cover object-[center_30%]" />
        </span>
        <span className="absolute top-2 right-4 h-16 w-1 origin-top rotate-12 bg-[#c9a45c]" />
      </div>
      <div className="px-5 pt-4 pb-5">
        <h3 className="m-0 font-[family-name:var(--font-serif)] text-5xl leading-none">Ellington</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#8a6a28] uppercase">Hubble · Cedar Point</p>
        <p className="m-0 mt-2 font-[family-name:var(--font-serif)] text-lg">A stylus drops; the vinyl opens into the day</p>
        <div className="mt-5">
          <Actions href="/hubble/ukblack/ellington" tone="navy" />
        </div>
      </div>
    </article>
  );
}

function MonarchCard() {
  return (
    <article className="mt-3 overflow-hidden bg-[#14080c] text-[#f6ebe0] shadow-[0_18px_40px_rgba(20,8,12,0.4)]">
      <div className="relative h-48 overflow-hidden">
        <img src="/photos/couple.jpg" alt="Claire and Thomas" className="size-full object-cover object-[center_30%] brightness-70" />
        <span className="absolute inset-y-0 left-0 w-[42%] border-r border-[#c9a227] bg-[#1c0e12]/75" />
        <span className="absolute inset-y-0 right-0 w-[42%] border-l border-[#c9a227] bg-[#1c0e12]/75" />
        <span className="absolute top-1/2 left-[40%] h-10 w-2 -translate-y-1/2 rounded-full bg-[#c9a227]" />
        <span className="absolute top-1/2 right-[40%] h-10 w-2 -translate-y-1/2 rounded-full bg-[#c9a227]" />
      </div>
      <div className="px-5 py-5">
        <h3 className="m-0 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em] text-[#c9a227]">Monarch</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#c9a227] uppercase">Modern · Four o&apos;clock</p>
        <p className="m-0 mt-2 text-sm text-white/75">Gold doors swing open onto the couple</p>
        <div className="mt-5">
          <Actions href="/modern/ukblack/monarch" tone="cream" />
        </div>
      </div>
    </article>
  );
}

function BasslineCard() {
  return (
    <article className="mt-3 overflow-hidden rounded-[1.4rem] bg-[#050507] text-[#f4f1ea] shadow-[0_18px_40px_rgba(5,5,7,0.45)]">
      <div className="relative h-40 overflow-hidden">
        <img src="/photos/kiss.jpg" alt="" className="size-full object-cover object-[center_35%] brightness-60" />
        <span className="absolute inset-x-[8%] top-1/2 h-0.5 -translate-y-1/2 bg-[#ff3d7f] shadow-[0_0_16px_#ff3d7f]" />
        <span className="absolute inset-x-[18%] top-[42%] h-0.5 bg-[#4df0ff]/80" />
        <span className="absolute inset-x-[24%] top-[58%] h-0.5 bg-[#4df0ff]/60" />
      </div>
      <div className="px-5 pb-5 pt-4">
        <h3 className="m-0 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em] text-[#ff3d7f]">Bassline</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#4df0ff] uppercase">Gen Z · Lake Rosseau</p>
        <p className="m-0 mt-2 text-sm text-white/70">Strobe cuts the day, then a neon wave holds</p>
        <div className="mt-5">
          <Actions href="/genz/ukblack/bassline" tone="story" />
        </div>
      </div>
    </article>
  );
}

function NottingCard() {
  return (
    <article className="mt-4 overflow-hidden rounded-[1.4rem] bg-[#0d0a10] text-[#fff6ec] shadow-[0_18px_40px_rgba(13,10,16,0.45)]">
      <div className="relative h-44 overflow-hidden">
        <img src="/photos/couple.jpg" alt="Claire and Thomas" className="size-full object-cover object-[center_30%] brightness-75" />
        <span className="absolute inset-y-0 left-[-10%] w-[40%] rotate-[-18deg] bg-[#e23b6a]/70 mix-blend-screen" />
        <span className="absolute inset-y-0 left-[30%] w-[35%] rotate-[14deg] bg-[#f0c14b]/55 mix-blend-screen" />
        <span className="absolute inset-y-0 right-[-5%] w-[30%] rotate-[-10deg] bg-[#5b2cff]/60 mix-blend-screen" />
      </div>
      <div className="px-5 pb-5">
        <h3 className="m-0 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em] text-[#e23b6a]">Notting</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#f0c14b] uppercase">Gen Z · Cedar Point</p>
        <p className="m-0 mt-2 text-sm text-white/70">Colour silks sweep the day, then love stays</p>
        <div className="mt-5">
          <Actions href="/genz/ukblack/notting" tone="story" />
        </div>
      </div>
    </article>
  );
}

function GenZCard({ family }: CardProps) {
  return (
    <article className="mt-3 overflow-hidden rounded-[1.8rem] bg-[#07080d] p-3 text-[#f6f3ec] shadow-[0_18px_40px_rgba(0,0,0,0.32)]">
      <div className="relative overflow-hidden rounded-[1.35rem]">
        <div className="absolute inset-x-3 top-3 z-[1] flex gap-1">
          {["0s", "2.6s", "5.2s"].map((delay) => (
            <span key={delay} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
              <span
                className="block h-full origin-left bg-white motion-reduce:animate-none"
                style={{ animation: `genz-bar 7.8s linear ${delay} infinite backwards` }}
              />
            </span>
          ))}
        </div>
        <CouplePhoto src={family.photo} className="aspect-[4/5] w-full object-cover object-[center_12%]" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-4 pt-12 pb-4">
          <span className="inline-block rounded-full bg-[#e4c36a] px-3 py-1 font-[family-name:var(--font-display)] text-xs font-extrabold tracking-[-0.03em] text-[#111] motion-safe:animate-[genz-bob_3.2s_ease-in-out_infinite] motion-reduce:animate-none">
            tap in
          </span>
        </div>
      </div>
      <div className="px-2 pt-4 pb-2">
        <h3 className="m-0 font-[family-name:var(--font-display)] text-5xl leading-none font-extrabold tracking-[-0.05em]">{family.name}</h3>
        <p className="m-0 mt-3 font-[family-name:var(--font-ui)] text-[0.68rem] tracking-[0.22em] text-[#e6d3a4] uppercase">{family.line}</p>
        <p className="m-0 mt-2 font-[family-name:var(--font-ui)] text-sm text-white/65">{family.note}</p>
        <div className="mt-4">
          <Actions href={family.href} tone="story" />
        </div>
      </div>
    </article>
  );
}

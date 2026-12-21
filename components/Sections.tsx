import { Fragment } from "react";
import {
  education,
  profile,
  projects,
  recognition,
  roles,
  type Role,
} from "@/lib/data";
import Image from "next/image";
import FestivalMark from "./FestivalMark";
import OrgLogo from "./OrgLogo";

function SectionHead({ title, aside }: { title: string; aside?: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-ink/20 pb-3">
      <h2 className="font-display text-[28px] leading-none tracking-[-0.01em] sm:text-[32px]">
        {title}
      </h2>
      {aside && <div className="font-mono text-[12px] text-ink-faint">{aside}</div>}
    </div>
  );
}

const shell = "mx-auto max-w-plate px-4 sm:px-6";

export function Work() {
  return (
    <section id="work" className={`${shell} scroll-mt-16 pt-28`}>
      <SectionHead title="Work" aside="2021 – now" />
      <ol>
        {roles.map((r) => (
          <Fragment key={r.id}>
            <WorkEntry role={r} />
            {r.id === "un" && (
              <li className="border-b border-ink/20 py-14">
                <Speaking />
              </li>
            )}
          </Fragment>
        ))}
      </ol>
    </section>
  );
}

function WorkEntry({ role: r }: { role: Role }) {
  const isHP = r.id === "hp";
  const layout = isHP
    ? "gap-4 sm:grid-cols-[1fr_11rem] sm:gap-x-7 lg:grid-cols-[13rem_1fr_14rem] lg:gap-x-10"
    : "gap-4 md:grid-cols-[13rem_1fr] md:gap-10";

  return (
    <li
      id={`role-${r.id}`}
      className={`grid scroll-mt-20 border-b border-ink/10 py-9 [&:target_h3]:text-pine ${layout}`}
    >
      <div className={`tabular font-mono text-[12px] leading-5 md:pt-1.5 ${isHP ? "sm:col-start-1 sm:row-start-1" : ""}`}>
        <p className="text-ink">{r.period}</p>
        <p className="text-ink-faint">{r.place}</p>
      </div>
      <div className={isHP ? "contents" : "lg:flex lg:items-start lg:gap-12"}>
        <div className={isHP ? "max-w-prose sm:col-start-1 lg:col-start-2 lg:row-start-1" : "max-w-prose"}>
          <div className="flex items-center gap-4">
            <OrgLogo id={r.orgId} size={44} />
            <div className="min-w-0">
              <h3 className="font-display text-[23px] leading-tight transition-colors">
                {r.url ? (
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="link">
                    {r.org}
                  </a>
                ) : (
                  r.org
                )}
              </h3>
              <p className="mt-0.5 text-[15px] text-ink-muted">{r.title}</p>
            </div>
          </div>
          <p className="mt-4 text-[16px] leading-[1.7]">{r.body}</p>
        </div>
        {r.photo && (
          <figure className={isHP
            ? "w-full max-w-[14rem] justify-self-center sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:pt-1 lg:col-start-3 lg:row-span-1"
            : "mx-auto mt-6 w-full max-w-[16rem] shrink-0 lg:mx-0 lg:mt-1 lg:w-56"}>
            <div className="border border-ink/20 bg-plate p-1">
              <Image
                src={r.photo.src}
                width={r.photo.width}
                height={r.photo.height}
                alt={r.photo.alt}
                sizes="16rem"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            {r.photo.caption && (
              <figcaption className="mt-2 text-center font-mono text-[11px] text-ink-faint">
                {r.photo.caption}
              </figcaption>
            )}
          </figure>
        )}
      </div>
      {isHP && <HPLaunches />}
    </li>
  );
}

const hpLaunches = [
  {
    title: "HP AI",
    text: "We launched HP AI to redesign the future of work for small and medium-sized businesses across the U.S.",
    href: "https://www.hp.com/hp_ai",
    action: "Explore HP AI",
    image: "/photos/hp-ai-before-after.png",
    alt: "HP AI turns four cluttered pages into a single printable recipe.",
    comparison: true,
  },
  {
    title: "HP AI Pro Bundle",
    text: "Bringing HP AI everywhere you work, from your phone and laptop to your printer!",
    href: "https://start.hp.com/us/en/ai-solutions/office",
    action: "See the full bundle",
    image: "/photos/hp-scan-to-email.png",
    alt: "Scan to Email Summary creates a subject line, file name and summary for a scanned invoice.",
    framing: "object-cover object-left origin-[6.5%_55%] scale-[1.43] motion-safe:group-hover:scale-[1.47]",
  },
  {
    title: "HP × Real Madrid",
    text: "Collaborated with Real Madrid to showcase HP AI in action.",
    href: "https://www.instagram.com/p/DU50wGJiOT4/",
    action: "Watch the ad",
    image: "/photos/hp-real-madrid.jpg",
    alt: "",
    framing: "object-cover motion-safe:group-hover:scale-[1.04]",
    video: true,
  },
];

// Page bounds in the original 1324 × 1078 screenshot. All five windows
// share one image request. The expand link still opens the complete original.
const recipeSheets = [
  { x: 134, y: 341, width: 211, height: 274, left: 7, top: 9, tilt: "-rotate-[7deg]" },
  { x: 356, y: 341, width: 211, height: 274, left: 24.6, top: 10, tilt: "rotate-[4deg]" },
  { x: 134, y: 626, width: 211, height: 274, left: 8.4, top: 44, tilt: "rotate-[4deg]" },
  { x: 356, y: 626, width: 211, height: 274, left: 25.6, top: 43, tilt: "-rotate-[5deg]" },
  { x: 758, y: 202, width: 441, height: 570, left: 56.5, top: 8, tilt: "rotate-[3deg]" },
];

function PrintComparison({ src, alt }: { src: string; alt: string }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="absolute inset-0 isolate overflow-hidden bg-pine-deep [container-type:inline-size]"
      style={{
        backgroundImage: "radial-gradient(ellipse at 70% 0%, #528574, transparent 75%), linear-gradient(140deg, #326556, #102f29)",
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "6.25cqw 6.25cqw",
        }}
      />
      {recipeSheets.map(({ x, y, width, height, left, top, tilt }) => (
        <div
          key={x + "-" + y}
          className={`absolute overflow-hidden bg-white shadow-[0_0.4cqw_0.4cqw_#061d1a40,0.7cqw_1.8cqw_2.7cqw_#03171470] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:rotate-0 ${tilt}`}
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: `${width / 13.2}%`,
            aspectRatio: `${width} / ${height}`,
          }}
        >
          <Image
            src={src}
            alt=""
            width={1324}
            height={1078}
            sizes="(min-width: 1152px) 338px, (min-width: 768px) 31vw, 100vw"
            quality={94}
            className="absolute max-w-none"
            style={{ width: `${132400 / width}%`, left: `${-100 * x / width}%`, top: `${-100 * y / height}%` }}
          />
        </div>
      ))}
      <svg aria-hidden="true" viewBox="0 0 400 250" className="absolute inset-0 h-full w-full" fill="none" stroke="#f6da9b" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M172 114Q192 94 216 109M207 96L217 110L201 113" />
      </svg>
      <div className="absolute inset-x-0 bottom-[6%] font-display text-[length:5cqw] leading-none text-plate">
        <span className="absolute bottom-0 left-[24%] -translate-x-1/2">Before</span>
        <span className="absolute bottom-0 left-[73%] -translate-x-1/2 whitespace-nowrap">With HP AI</span>
      </div>
    </div>
  );
}

function HPLaunches() {
  return (
    <div className="col-span-full mt-3">
      <p className="mb-5 flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.12em] text-pine after:h-px after:flex-1 after:bg-ink/15">
        What I launched at HP
      </p>
      <ul className="grid gap-9 md:grid-cols-3 md:gap-5 lg:gap-8">
        {hpLaunches.map((launch) => (
          <li key={launch.href} className="relative">
            <a
              href={launch.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col"
            >
              <div className="border border-ink/20 bg-plate p-1 transition-colors group-hover:border-pine group-focus-visible:border-pine">
                <div className="relative aspect-[8/5] overflow-hidden bg-white">
                  {launch.comparison ? (
                    <PrintComparison src={launch.image} alt={launch.alt} />
                  ) : (
                    <Image
                      fill
                      alt={launch.alt}
                      src={launch.image}
                      quality={90}
                      sizes="(min-width: 1152px) 510px, (min-width: 768px) 48vw, 150vw"
                      className={`${launch.framing} motion-safe:transition-transform motion-safe:duration-500`}
                    />
                  )}
                  {launch.video && (
                    <span aria-hidden="true" className="absolute bottom-3 left-3 flex items-center gap-1.5 font-mono text-[12px] text-white">
                      <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor">
                        <path d="M2 1v10l9-5z" />
                      </svg>
                      1:00
                    </span>
                  )}
                </div>
              </div>
              <h4 className="mt-4 font-display text-[21px] leading-tight group-hover:text-pine lg:text-[24px]">
                {launch.title}
              </h4>
              <p className="mb-4 mt-2 text-[15px] leading-relaxed text-ink-muted">{launch.text}</p>
              <span className="mt-auto text-[14px] font-medium text-pine">
                <span className="link group-hover:decoration-pine">{launch.action}</span>{" "}
                <span aria-hidden="true">↗</span>
              </span>
            </a>
            {!launch.video && (
              <a
                href={launch.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View full ${launch.title} screenshot in a new tab`}
                title="View full screenshot"
                className="absolute right-2 top-2 grid size-9 cursor-zoom-in place-items-center rounded-full border border-ink/15 bg-white/95 text-pine shadow-sm transition-colors hover:bg-pine hover:text-white"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6m0 6 7-7" />
                </svg>
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className={`${shell} scroll-mt-16 pt-28`}>
      <SectionHead
        title="Projects"
        aside={
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="link">
            All on GitHub
          </a>
        }
      />
      <ul className="grid md:grid-cols-2 md:gap-x-12">
        {projects.map((p) => (
          <li key={p.name} className="border-b border-ink/10 py-7">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-[21px] leading-tight">
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="link">
                    {p.name}
                  </a>
                ) : (
                  p.name
                )}
              </h3>
              <span className="tabular font-mono text-[12px] text-ink-faint">{p.year}</span>
            </div>
            <p className="mt-2 max-w-prose text-[15px] leading-relaxed text-ink-muted">{p.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const sessions = [
  {
    title: "Responsible Innovation",
    date: "March 31, 2026",
    image: "/photos/dosti-responsible-innovation.jpg",
    height: 1005,
    alt: "Haider Gillani moderating the panel with Bilal Zuberi and Gaurab Bansal at Stanford",
    speakers: [
      ["Bilal Zuberi", "Managing Partner, Red Glass Ventures"],
      ["Gaurab Bansal", "Executive Director, RIL"],
    ],
    recording: profile.dosti.recording,
  },
  {
    title: "Scaling Dosti Beyond Indo-Pak",
    date: "April 1, 2026",
    image: "/photos/dosti-scaling.jpg",
    height: 1199,
    alt: "Haider Gillani in conversation with Sumaiya Balbale at Stanford",
    speakers: [["Sumaiya Balbale", "Former Sequoia COO"]],
    recording: "https://www.youtube.com/watch?v=xrlT1ovdz9I",
  },
];

function Speaking() {
  return (
    <section id="dosti" className="scroll-mt-20">
      <SectionHead title="Speaking" aside="Stanford University" />
      <p className="mt-5 text-[16px] leading-relaxed text-ink-muted">
        As part of the{" "}
        <a
          href={profile.dosti.team + "#:~:text=Haider%20Gillani,Intern%20%40%20United%20Nations"}
          className="link text-pine"
          target="_blank"
          rel="noopener noreferrer"
        >
          {profile.dosti.name} core team
        </a>
        , I moderated two conversations at the Stanford Indo-Pak Dosti Conference.
      </p>
      <div className="mt-8 grid gap-12 md:grid-cols-2">
        {sessions.map((session) => (
          <article key={session.title} className="flex flex-col">
            <a
              href={session.recording}
              className="group block"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="border border-ink/20 bg-plate p-1.5 transition-colors group-hover:border-pine">
                <Image
                  src={session.image}
                  width={1800}
                  height={session.height}
                  alt={session.alt}
                  sizes="(min-width: 1152px) 514px, (min-width: 768px) 45vw, 100vw"
                  className="aspect-video w-full object-cover object-[50%_45%]"
                />
              </div>
              <p className="mt-5 font-mono text-[12px] text-ink-muted">{session.date}</p>
              <h3 className="mt-2 font-display text-[24px] leading-tight tracking-[-0.01em] group-hover:text-pine lg:text-[28px]">
                {session.title}
              </h3>
            </a>
            <ul className="mb-4 mt-3 space-y-1 text-[15px] leading-relaxed text-ink-muted">
              {session.speakers.map(([name, role]) => (
                <li key={name}>
                  <span className="font-medium text-ink">{name}</span>, {role}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-pine">
              <a href={session.recording} className="link" target="_blank" rel="noopener noreferrer">
                {session.speakers.length === 1 ? "Watch the conversation" : "Watch the panel"} on YouTube
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Background() {
  return (
    <section className={`${shell} grid gap-20 pt-28 md:grid-cols-2 md:gap-12`}>
      <div>
        <SectionHead title="Recognition" />
        <ul>
          {recognition.map((r) => (
            <li key={r.what} className="flex gap-4 border-b border-ink/10 py-5">
              <OrgLogo id={r.orgId} size={40} className="mt-0.5" />
              <div className="min-w-0 flex-1">
                <p className="font-display text-[18px] leading-snug">{r.what}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-muted">{r.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <SectionHead title="Education" />
        <ul>
          {education.map((e) => (
            <li key={e.school} className="flex gap-4 border-b border-ink/10 py-5">
              <OrgLogo id={e.orgId} size={40} className="mt-0.5" />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-display text-[18px] leading-snug">{e.school}</p>
                  <span className="tabular font-mono text-[12px] text-ink-faint">{e.year}</span>
                </div>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-muted">
                  {e.detail}
                  {e.orgId === "minerva" && (
                    <>
                      {" "}
                      <a href={profile.minervaInterview.url} className="link" target="_blank" rel="noopener noreferrer">
                        Read my Minerva interview
                      </a>
                    </>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Acting() {
  return (
    <section id="acting" className={`${shell} scroll-mt-16 pt-24`}>
      <SectionHead title="Acting" aside="San Francisco · 2024" />
      <figure className="mt-8 grid items-center gap-7 md:grid-cols-[2fr_3fr] md:gap-16">
        <div className="mx-auto w-full max-w-[22rem] border border-ink/20 bg-plate p-1.5">
          <div className="relative">
            <Image
              src="/photos/24h-film-fest.jpg"
              width={1054}
              height={1492}
              sizes="(min-width: 400px) 338px, 90vw"
              className="h-auto w-full"
              alt="Haider Gillani in blue light on the 24H Film Fest poster"
            />
            <FestivalMark />
          </div>
        </div>
        <figcaption className="max-w-md">
          <p className="font-mono text-[12px] text-ink-muted">October 18–19, 2024</p>
          <h3 className="mt-3 font-display text-[32px] leading-tight tracking-tight sm:text-[42px]">
            24H Film Fest
          </h3>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-muted">
            We had 24 hours to write, shoot and edit a short film. I was in front of the camera
            at Minerva’s 24H Film Fest in San Francisco. That’s me on the festival poster.
          </p>
        </figcaption>
      </figure>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className={`${shell} scroll-mt-16 pb-20 pt-28`}>
      <SectionHead title="Contact" />
      <div className="mt-8">
        <p className="mb-3 text-[16px] text-ink-muted">Email is the best way to reach me.</p>
        <a
          href={`mailto:${profile.email}`}
          className="link break-words font-display text-[22px] sm:text-[36px]"
        >
          {profile.email}
        </a>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          <a href={profile.resume} download className="link">
            Download résumé (PDF)
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="me noopener noreferrer" className="link">
            LinkedIn
          </a>
          <a href={profile.links.github} target="_blank" rel="me noopener noreferrer" className="link">
            GitHub
          </a>
          <a href={profile.links.instagram} target="_blank" rel="me noopener noreferrer" className="link">
            Instagram
          </a>
        </p>
      </div>
    </section>
  );
}

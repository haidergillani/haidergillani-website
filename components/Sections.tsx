import {
  education,
  profile,
  projects,
  recognition,
  roles,
} from "@/lib/data";
import Image from "next/image";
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
          <li
            key={r.id}
            id={`role-${r.id}`}
            className="grid scroll-mt-20 gap-4 border-b border-ink/10 py-9 md:grid-cols-[13rem_1fr] md:gap-10 [&:target_h3]:text-pine"
          >
            <div className="tabular font-mono text-[12px] leading-5 md:pt-1.5">
              <p className="text-ink">{r.period}</p>
              <p className="text-ink-faint">{r.place}</p>
            </div>
            <div className="lg:flex lg:items-start lg:gap-12">
            <div className="max-w-prose">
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
              <figure className="mx-auto mt-6 w-full max-w-[16rem] shrink-0 lg:mx-0 lg:mt-1 lg:w-56">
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
          </li>
        ))}
      </ol>
    </section>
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
    agenda: profile.dosti.agenda + "#:~:text=Scaling%20Dosti%20Beyond,by%20Haider%20Gillani",
    recording: "https://www.youtube.com/watch?v=xrlT1ovdz9I",
  },
];

function Speaking() {
  return (
    <section id="dosti" className="scroll-mt-20 md:col-span-2 md:mt-16">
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
              href={session.agenda ?? session.recording}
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
              {session.agenda && (
                <a href={session.agenda} className="link" target="_blank" rel="noopener noreferrer">
                  View April 1 agenda
                </a>
              )}
              <a href={session.recording} className="link" target="_blank" rel="noopener noreferrer">
                {session.agenda ? "Watch the conversation" : "Watch the panel"} on YouTube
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
      <Speaking />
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

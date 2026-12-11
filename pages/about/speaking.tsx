import Image from "next/image";
import Link from "next/link";
import React from "react";
import AdvisoryCta from "../../lib/components/AdvisoryCta";
import JsonLd, {
  PERSON_ID,
  breadcrumbJsonLd,
} from "../../lib/components/JsonLd";
import Layout from "../../lib/components/Layout";
import PageHeader from "../../lib/components/PageHeader";
import PageShell from "../../lib/components/PageShell";

type TalkLink = {
  label: string;
  href: string;
  external?: boolean;
};

type UpcomingTalk = {
  event: string;
  eventHref: string;
  format: string;
  meta: string;
  /** Shown in "Recent Talks" once the talk is over. */
  recentMeta: string;
  title: string;
  description: string;
  /** ISO 8601 with offset — drives upcoming/recent and Event structured data. */
  startDate: string;
  endDate: string;
  venue: string;
  locality: string;
  links?: TalkLink[];
};

type RecentTalk = {
  event: string;
  eventHref?: string;
  meta: string;
  title: string;
  links?: TalkLink[];
};

type ArchiveTalk = {
  event: string;
  eventHref: string;
  meta: string;
  title: string;
  titleHref?: string;
  links?: TalkLink[];
};

const upcoming: UpcomingTalk[] = [];

const recent: RecentTalk[] = [
  {
    event: "Never Code Alone",
    eventHref: "https://www.youtube.com/@NeverCodeAlone",
    meta: "9 Dec 2026 · Livestream · Guest · 107 min",
    title: "From Vibe Coding to Agentic Engineering: Designing the Modern SDLC",
    links: [
      {
        label: "Video",
        href: "https://www.youtube.com/watch?v=YNpA90JVPf4",
        external: true,
      },
    ],
  },
  {
    event: "Digitale Leute Summit",
    eventHref: "https://www.digitale-leute.de/summit/26/",
    meta: "17 Nov 2026 · Cologne · AI Deep Dive Day · 60 min",
    title: "From Vibe Coding to Agentic Engineering: Designing the Modern SDLC",
    links: [
      {
        label: "Notes",
        href: "/blog/factory-factory-factory-digitale-leute-summit",
      },
      {
        label: "Slides",
        href: "https://drublic.github.io/talk-agentic-sdlc/60.html",
        external: true,
      },
      {
        label: "Talk page",
        href: "https://www.digitale-leute.de/summit/26/schedule/from-vibe-coding-to-agentic-engineering-designing-the-modern-sdlc/",
        external: true,
      },
    ],
  },
  {
    event: "code.talks",
    eventHref: "https://codetalks.com/",
    meta: "5 Nov 2026 · Kinopolis Hamburg · Stage 3 · 20 min",
    title: "From Vibe Coding to Agentic Engineering: Designing the Modern SDLC",
    links: [
      {
        label: "Notes",
        href: "/blog/from-vibe-coding-agentic-engineering-code-talks",
      },
      {
        label: "Video",
        href: "https://www.youtube.com/watch?v=TI9Z9XZA58M",
        external: true,
      },
      {
        label: "Slides",
        href: "https://drublic.github.io/talk-agentic-sdlc/20.html",
        external: true,
      },
      {
        label: "Talk page",
        href: "https://codetalks.com/speaker/hans-reinl",
        external: true,
      },
    ],
  },
  {
    event: "t3 CTO Summit",
    eventHref: "https://www.t3-summit.com/",
    meta: "Oct 2026 · CityCube Berlin · Roundtable",
    title: "Beyond the Hype: Driving Pragmatic AI Adoption and Team Governance",
    links: [
      {
        label: "Notes",
        href: "/blog/ai-adoption-governance-roles-t3-cto-summit",
      },
    ],
  },
  {
    event: "Digitale Leute School & neuefische",
    meta: "since March 2026 · Coach · Bootcamps",
    title:
      "AI Software Engineering & Vibe Coding — RAG, MCP, guardrails, and agentic engineering",
  },
  {
    event: "t3 CTO Summit",
    eventHref: "https://www.t3-summit.com/t3-berlin",
    meta: "2025 · Berlin · Panels",
    title: "Engineering metrics — how to bring them into your organization",
  },
  {
    event: "LeadingEng Berlin",
    eventHref: "https://leaddev.com/leadingeng-berlin/",
    meta: "2024 · Berlin",
    title: "Engineering metrics and data-driven engineering leadership",
  },
];

const themes = [
  {
    label: "Agentic engineering",
    text: "How teams map AI agents across the SDLC — discovery, delivery, and operations — with clear ownership at each phase.",
  },
  {
    label: "AI adoption & governance",
    text: "Pragmatic rollout patterns, role design, and guidelines that protect the codebase without freezing teams.",
  },
  {
    label: "AI engineering coaching",
    text: "Bootcamp-style and team coaching on production AI patterns — resilient RAG, MCP integrations, vector stores, guardrails, and agentic workflows across the SDLC.",
  },
  {
    label: "RAG & MCP workshops",
    text: "Hands-on sessions on retrieval systems and the Model Context Protocol — from indexing strategies to production connections.",
  },
  {
    label: "Engineering leadership",
    text: "Metrics programs, team scaling, and leadership practices for high-performing product organizations.",
  },
];

const archive: ArchiveTalk[] = [
  {
    event: "MODXpo",
    eventHref: "http://2015.modxpo.eu/",
    meta: "2015 · Munich",
    title: "Workflow: Frontend Tooling — “Tool with it!”",
  },
  {
    event: "SoCoded",
    eventHref: "https://socoded.com/",
    meta: "2013 · Hamburg",
    title: "Starting Front-End Projects",
    titleHref: "https://drublic.github.io/socoded-init",
    links: [
      {
        label: "Video",
        href: "https://www.youtube.com/watch?v=a9IlYbgZbPk",
        external: true,
      },
    ],
  },
  {
    event: "Frontend Conference",
    eventHref: "https://2013.frontendconf.ch/",
    meta: "2013 · Zürich",
    title: "Be Friends With You Designer And Style Guides — Updated",
    titleHref: "https://drublic.github.io/fec-styleguides/",
    links: [
      {
        label: "Video",
        href: "https://www.ustream.tv/recorded/37954517",
        external: true,
      },
    ],
  },
  {
    event: "Beyond Tellerrand",
    eventHref: "https://2013.beyondtellerrand.com/",
    meta: "2013 · Düsseldorf · Side stage",
    title: "Component Based Development",
    titleHref: "https://drublic.github.io/component-based-development/",
  },
  {
    event: "Front-Trends",
    eventHref: "https://2013.front-trends.com/",
    meta: "2013 · Warsaw",
    title: "Be Friends With You Designer And Style Guides",
    titleHref: "https://drublic.github.io/ft-styleguides",
    links: [
      {
        label: "Video",
        href: "https://vimeo.com/68680321",
        external: true,
      },
    ],
  },
  {
    event: "UX Munich",
    eventHref: "https://uxmunich.com/",
    meta: "2013 · Munich",
    title: "Be Friends With You Designer And Style Guides",
    titleHref: "https://slides.drublic.de/uxm-styleguides/",
    links: [
      {
        label: "Video",
        href: "https://vimeo.com/65822198",
        external: true,
      },
    ],
  },
  {
    event: "TakeOff Conference",
    eventHref: "https://takeoffconf.com/",
    meta: "2013 · Lille",
    title: "Writing Awesome Code — Extended Version",
    titleHref: "https://slides.drublic.de/takeoff-awesome-code/",
    links: [
      {
        label: "Video",
        href: "https://www.youtube.com/watch?v=Rg_AW_FPWsY",
        external: true,
      },
    ],
  },
  {
    event: "Fronteers",
    eventHref: "https://fronteers.nl/congres/2012",
    meta: "2012 · Amsterdam · Jam Session",
    title: "Writing Awesome Code",
    titleHref: "https://slides.drublic.de/awesome-code/",
    links: [
      {
        label: "Video",
        href: "https://vimeo.com/51856235",
        external: true,
      },
    ],
  },
];

const ExternalLink = ({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <a
    href={href}
    className={className}
    target="_blank"
    rel="noopener noreferrer"
  >
    {children}
  </a>
);

const TalkLinks = ({ links }: { links?: TalkLink[] }) => {
  if (!links?.length) {
    return null;
  }

  return (
    <ul className="speaking-talk__links">
      {links.map((link) => (
        <li key={`${link.label}-${link.href}`}>
          {link.external || link.href.startsWith("http") ? (
            <ExternalLink href={link.href}>{link.label}</ExternalLink>
          ) : (
            <Link href={link.href}>{link.label}</Link>
          )}
        </li>
      ))}
    </ul>
  );
};

const eventJsonLd = (talk: UpcomingTalk) => ({
  "@context": "https://schema.org",
  "@type": "Event",
  name: `${talk.title} — ${talk.event}`,
  description: talk.description,
  startDate: talk.startDate,
  endDate: talk.endDate,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  url: talk.eventHref,
  location: {
    "@type": "Place",
    name: talk.venue,
    address: {
      "@type": "PostalAddress",
      addressLocality: talk.locality,
      addressCountry: "DE",
    },
  },
  organizer: { "@type": "Organization", name: talk.event, url: talk.eventHref },
  performer: { "@id": PERSON_ID },
});

type SpeakingProps = {
  /** Build/revalidation time; talks that ended before it move to "Recent". */
  now: number;
};

const Speaking = ({ now }: SpeakingProps) => {
  const upcomingTalks = upcoming.filter(
    (talk) => new Date(talk.endDate).getTime() > now,
  );
  const pastTalks: RecentTalk[] = upcoming
    .filter((talk) => new Date(talk.endDate).getTime() <= now)
    .map(({ event, eventHref, recentMeta, title, links }) => ({
      event,
      eventHref,
      meta: recentMeta,
      title,
      links,
    }));
  const recentTalks = [...pastTalks, ...recent];

  return (
    <Layout
      title="Public Speaking — RAG, MCP, Agentic Engineering"
      description="Hans Christian Reinl speaks at conferences (t3 CTO Summit, LeadingEng Berlin, and more) on agentic engineering across the SDLC, RAG, MCP, AI-assisted development, and engineering leadership."
    >
      <JsonLd
        data={[
          ...upcoming.map(eventJsonLd),
          breadcrumbJsonLd([{ name: "Speaking", path: "/about/speaking" }]),
        ]}
      />
      <main id="content" className="main" role="main">
        <PageShell>
          <PageHeader
            label="Conferences, coaching & workshops"
            title="Public Speaking"
            lead={
              <p>
                I speak about AI engineering, agentic workflows, engineering
                leadership, and building high-scale platforms. I also coach AI
                Software Engineering bootcamps at Digitale Leute School and
                neuefische. Available for keynotes, conference talks, panel
                discussions, and team workshops.
              </p>
            }
            media={
              <figure className="speaking-hero">
                <Image
                  src="/assets/digitale-leute-summit-2026-audience.jpg"
                  alt="Hans Christian Reinl presenting “Why Vibe Breaks in a Real Project” to a full room at the Digitale Leute Summit in Cologne"
                  width={1600}
                  height={1066}
                  className="speaking-hero__image"
                  sizes="(min-width: 56em) 28rem, 100vw"
                  priority
                />
                <figcaption className="image__caption image__caption--no-border speaking-hero__caption">
                  AI Deep Dive Day at the Digitale Leute Summit, Cologne, 17
                  November 2026.
                  <span className="image__caption__copywrite">
                    Marius, Digitale Leute
                  </span>
                </figcaption>
              </figure>
            }
          >
            <div className="button-group speaking-header__actions">
              <a href="mailto:hi@hansreinl.de" className="button button--large">
                Invite me to speak
              </a>
              <Link
                href="/info"
                className="button button--large button--outline"
              >
                Speaker kit
              </Link>
              <a
                href="https://www.linkedin.com/in/hreinl/"
                className="button button--large button--outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </PageHeader>

          {upcomingTalks.length > 0 ? (
            <section
              className="info-section speaking-upcoming"
              aria-labelledby="speaking-upcoming-heading"
            >
              <h2
                id="speaking-upcoming-heading"
                className="info-section__title"
              >
                Upcoming Talks
              </h2>

              <div className="speaking-upcoming__list">
                {upcomingTalks.map((talk) => {
                  const start = new Date(talk.startDate);
                  const part = (opts: Intl.DateTimeFormatOptions) =>
                    new Intl.DateTimeFormat("en-GB", {
                      timeZone: "Europe/Berlin",
                      ...opts,
                    }).format(start);
                  const place = talk.meta.split(" · ").slice(1);

                  return (
                    <article
                      key={`${talk.event}-${talk.meta}`}
                      className="event-card"
                    >
                      <time
                        className="event-card__date"
                        dateTime={talk.startDate}
                      >
                        <span className="event-card__weekday">
                          {part({ weekday: "long" })}
                        </span>
                        <span className="event-card__day">
                          {part({ day: "numeric" })}
                        </span>
                        <span className="event-card__month">
                          {part({ month: "long", year: "numeric" })}
                        </span>
                        <span className="event-card__time">
                          {part({ hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </time>
                      <div className="event-card__body">
                        <p className="event-card__where">
                          <ExternalLink
                            href={talk.eventHref}
                            className="event-card__brand"
                          >
                            {talk.event}
                          </ExternalLink>
                          <span>{place.join(", ")}</span>
                        </p>
                        <h3 className="event-card__title">{talk.title}</h3>
                        <p className="event-card__desc">{talk.description}</p>
                        <p className="event-card__format">{talk.format}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ) : null}

          <section
            className="info-section"
            aria-labelledby="speaking-recent-heading"
          >
            <h2 id="speaking-recent-heading" className="info-section__title">
              Recent Talks
            </h2>

            <ul className="speaking-talk-list">
              {recentTalks.map((talk) => (
                <li
                  key={`${talk.event}-${talk.meta}-${talk.title}`}
                  className="speaking-talk"
                >
                  <p className="speaking-talk__meta">
                    {talk.eventHref ? (
                      <ExternalLink href={talk.eventHref}>
                        {talk.event}
                      </ExternalLink>
                    ) : (
                      <span>{talk.event}</span>
                    )}
                    <span aria-hidden="true"> · </span>
                    {talk.meta}
                  </p>
                  <p className="speaking-talk__title">{talk.title}</p>
                  <TalkLinks links={talk.links} />
                </li>
              ))}
            </ul>
          </section>

          <section
            className="info-section"
            aria-labelledby="speaking-themes-heading"
          >
            <h2 id="speaking-themes-heading" className="info-section__title">
              Topics I Speak About
            </h2>
            <p className="info-section__intro">
              Flagship themes for keynotes, deep dives, and workshops. For bio
              and press assets, see the{" "}
              <Link href="/info">speaker information page</Link>.
            </p>

            <div className="speaking-themes">
              {themes.map((theme) => (
                <article key={theme.label} className="info-card">
                  <h3 className="info-card__label">{theme.label}</h3>
                  <p className="info-card__text">{theme.text}</p>
                </article>
              ))}
            </div>
          </section>

          <figure className="speaking-photo">
            <Image
              src="/assets/t3-cto-summit-2026-roundtable-discussion.jpg"
              alt="Hans Christian Reinl talking with engineering leaders during his roundtable at the t3 CTO Summit, Berlin"
              width={1600}
              height={1067}
              className="speaking-photo__image"
              sizes="(min-width: 48em) 40rem, 100vw"
            />
            <figcaption className="image__caption image__caption--no-border">
              Hosting the AI adoption and governance roundtable — t3 CTO Summit,
              CityCube Berlin, 9 October 2026.{" "}
              <Link href="/blog/ai-adoption-governance-roles-t3-cto-summit">
                Notes from the roundtable
              </Link>
              <span className="image__caption__copywrite">t3 CTO Summit</span>
            </figcaption>
          </figure>

          <section
            className="info-section"
            aria-labelledby="speaking-archive-heading"
          >
            <details className="speaking-archive">
              <summary id="speaking-archive-heading">
                Earlier talks (2012–2015)
              </summary>
              <p className="speaking-archive__intro">
                Front-end tooling, style guides, and component-based development
                — mostly with slides and video where available.
              </p>
              <ul className="speaking-talk-list speaking-talk-list--compact">
                {archive.map((talk) => (
                  <li
                    key={`${talk.event}-${talk.meta}-${talk.title}`}
                    className="speaking-talk"
                  >
                    <p className="speaking-talk__meta">
                      <ExternalLink href={talk.eventHref}>
                        {talk.event}
                      </ExternalLink>
                      <span aria-hidden="true"> · </span>
                      {talk.meta}
                    </p>
                    <p className="speaking-talk__title">
                      {talk.titleHref ? (
                        <ExternalLink href={talk.titleHref}>
                          {talk.title}
                        </ExternalLink>
                      ) : (
                        talk.title
                      )}
                    </p>
                    <TalkLinks links={talk.links} />
                  </li>
                ))}
              </ul>
            </details>
          </section>
        </PageShell>

        <AdvisoryCta />
      </main>
    </Layout>
  );
};

export const getStaticProps = async () => ({
  props: { now: Date.now() },
  // Re-render hourly so finished talks move from "Upcoming" to "Recent".
  revalidate: 3600,
});

export default Speaking;

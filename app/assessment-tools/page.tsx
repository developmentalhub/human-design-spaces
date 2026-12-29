import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Environmental Assessment Tools | Human Design Spaces",
  description:
    "Explore environmental assessment through functional accessibility, human movement, sensory experiences and meaningful participation.",
};

const perspectives = [
  {
    title: "Movement and independence",
    description:
      "Consider how people move, reach, rest and participate in everyday activities.",
  },
  {
    title: "Sensory and cognitive experience",
    description:
      "Explore lighting, acoustics, environmental predictability and navigation.",
  },
  {
    title: "Meaningful participation",
    description:
      "Consider opportunities for personal choice, social connection and inclusion.",
  },
  {
    title: "Connection to nature",
    description:
      "Explore how people can experience and engage with natural environments.",
  },
];

export default function AssessmentToolsPage() {
  return (
    <main className="at-page">

      

      <section className="at-hero">

        <div>
          <p className="at-eyebrow">
            Environmental Assessment Tools
          </p>

          <h1>
            Observe the environment.
            Understand the experience.
          </h1>

          <p className="at-intro">
            A structured approach to exploring how people
            experience, navigate and participate within a space.
          </p>

          <p>
            Designed to support reflective practice, meaningful
            observations and informed design conversations.
          </p>

          <Link href="/consultancy" className="at-button">
            Explore Guided Environmental Reviews
          </Link>
        </div>

        <figure>
          <div className="at-hero-image">
            <Image
              src="/images/human-centred-principles.webp"
              alt="Axonometric architectural illustration exploring human-centred environmental design principles"
              fill
              priority
              sizes="(max-width: 850px) 100vw, 55vw"
            />
          </div>

          <figcaption>
            Exploratory design study
          </figcaption>
        </figure>

      </section>

      <section className="at-perspectives">

        <div className="at-heading">

          <p className="at-eyebrow">
            Looking beyond the floor plan
          </p>

          <h2>
            What is the environment enabling people to do?
          </h2>

        </div>

        <div className="at-grid">

          {perspectives.map((perspective) => (
            <article key={perspective.title}>
              <h3>{perspective.title}</h3>
              <p>{perspective.description}</p>
            </article>
          ))}

        </div>

      </section>

      <section className="at-tool" id="interactive-tools">

        <figure>
          <div className="at-image">
            <Image
              src="/images/early-childhood-sensory-garden.webp"
              alt="Exploratory early childhood outdoor learning and sensory garden"
              fill
              sizes="(max-width: 850px) 100vw, 50vw"
            />
          </div>

          <figcaption>
            Exploratory design study · Outdoor learning
          </figcaption>
        </figure>

        <div>
          <p className="at-eyebrow">
            Interactive environmental assessment
          </p>

          <h2>
            Developmentally informed environments.
          </h2>

          <p>
            Explore the relationship between early childhood
            environments, motor development, sensory experiences,
            independent exploration and everyday participation.
          </p>

          <div className="at-availability">

            <strong>Developmental Environment Explorer</strong>

            <p>
              Walk through your learning environment, recognise its strengths
              and discover opportunities for meaningful change.
            </p>

            <Link
              href="/assessment-tools/environment"
              className="at-launch"
            >
              Start exploring
            </Link>

            <p className="at-pilot-note">
              Interactive pilot. Save your progress and return at your own pace.
              This is a reflective design tool, not a compliance assessment.
            </p>

          </div>

          <Link href="/education" className="at-text-link">
            Explore Early Childhood & Education
          </Link>

        </div>

      </section>

      <section className="at-feature">

        <div>
          <p className="at-eyebrow">
            Specialist environmental reviews
          </p>

          <h2>
            Some design questions benefit from a conversation.
          </h2>

          <p>
            Alongside our assessment tools, we provide individualised
            design consultancy for projects with specific requirements,
            complex environments or evolving design challenges.
          </p>

          <Link href="/enquiries" className="at-button">
            Enquire About Your Project
          </Link>

        </div>

        <figure>
          <div className="at-image">
            <Image
              src="/images/consultancy-plan-review.webp"
              alt="Illustrative environmental design plan review"
              fill
              sizes="(max-width: 850px) 100vw, 50vw"
            />
          </div>

          <figcaption>
            Illustrative environmental review
          </figcaption>
        </figure>

      </section>

      <section className="at-scope">

        <p>
          Environmental assessment tools are intended to support
          observation and reflective design practice. They are not
          clinical diagnostic instruments, validated compliance audits
          or substitutes for project-specific professional assessments.
        </p>

      </section>

      <section className="at-cta">

        <h2>
          Let's brainstorm your project's needs together.
        </h2>

        <Link href="/enquiries" className="at-light-button">
          Project Enquiries
        </Link>

      </section>

      

      <style>{`
        .at-page {
          --forest: #304a3c;
          --sage: #dce5d6;
          --paper: #f7f6f0;
          --stone: #ede9df;
          --muted: #536457;
          --line: #cbd4c6;
          background: var(--paper);
          color: var(--forest);
          font-family: Arial, Helvetica, sans-serif;
          line-height: 1.65;
        }

        .at-page * {
          box-sizing: border-box;
        }

        .at-page h1,
        .at-page h2,
        .at-page h3 {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 400;
          letter-spacing: -0.035em;
          line-height: 1.16;
          margin: 0;
        }

        .at-page h1 {
          font-size: clamp(2.8rem, 4.8vw, 5rem);
        }

        .at-page h2 {
          font-size: clamp(2rem, 3.5vw, 3.5rem);
        }

        .at-page h3 {
          font-size: clamp(1.45rem, 2vw, 1.9rem);
        }

        .at-page p {
          font-size: 1rem;
          color: var(--muted);
          margin: 18px 0;
        }

        .at-page a {
          text-decoration: none;
          color: inherit;
        }

        .at-page a:focus-visible {
          outline: 3px solid #697d65;
          outline-offset: 5px;
        }

        .at-page figure {
          margin: 0;
          min-width: 0;
        }

        .at-page figcaption {
          color: var(--muted);
          font-size: 0.72rem;
          padding-top: 9px;
        }

        .at-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 4%;
          gap: 24px;
          border-bottom: 1px solid var(--line);
        }

        .at-brand {
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        .at-brand span {
          font-family: Georgia, serif;
          font-size: 1.55rem;
        }

        .at-brand small {
          color: var(--muted);
          font-size: 0.65rem;
        }

        .at-header nav {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 18px;
          font-size: 0.82rem;
        }

        .at-header nav a:hover {
          text-decoration: underline;
          text-underline-offset: 6px;
        }

        .at-page .at-button {
          display: inline-block;
          padding: 13px 23px;
          background: var(--forest);
          color: white;
          font-size: 0.85rem;
          border-radius: 2px;
        }

        .at-page .at-button:hover {
          background: #41604e;
        }

        .at-page .at-eyebrow {
          text-transform: uppercase;
          letter-spacing: 0.16em;
          font-size: 0.7rem;
          font-weight: 600;
          margin: 0 0 20px;
        }

        .at-page .at-intro {
          font-size: 1.2rem;
        }

        .at-hero {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          align-items: center;
          gap: 6%;
          padding: 55px 6% 65px;
        }

        .at-hero-image,
        .at-image {
          position: relative;
          aspect-ratio: 1.5;
          background: var(--stone);
        }

        .at-hero-image {
          aspect-ratio: 1.28;
        }

        .at-hero-image img,
        .at-image img {
          object-fit: contain;
        }

        .at-perspectives {
          background: var(--sage);
          padding: 65px 6%;
        }

        .at-heading {
          max-width: 850px;
          margin: 0 auto 40px;
          text-align: center;
        }

        .at-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 28px;
          max-width: 1450px;
          margin: auto;
        }

        .at-grid article {
          border-top: 1px solid #aab9a8;
          padding-top: 20px;
        }

        .at-grid p {
          margin-top: 12px;
        }

        .at-tool,
        .at-feature {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 7%;
          padding: 65px 6%;
        }

        .at-feature {
          grid-template-columns: 0.9fr 1.1fr;
          background: #edf1e9;
        }

        .at-availability {
          background: #edf1e9;
          padding: 20px;
          margin: 25px 0;
          border-left: 3px solid #697d65;
        }

        .at-page .at-launch {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 48px;
          padding: 14px 26px;
          margin-top: 20px;
          background: #304b3e;
          color: #ffffff;
          border: 1px solid #304b3e;
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 500;
          line-height: 1.4;
          transition: background 180ms ease;
        }

        .at-page .at-launch:hover {
          background: #476655;
          border-color: #476655;
        }

        .at-page .at-launch:focus-visible {
          outline: 3px solid #304b3e;
          outline-offset: 4px;
        }

        .at-availability .at-pilot-note {
          margin-top: 16px;
          font-size: 0.8rem;
          line-height: 1.6;
          color: #405247;
        }

.at-availability strong {
          font-weight: 600;
          font-size: 0.9rem;
        }

        .at-availability p {
          margin: 8px 0 0;
          font-size: 0.9rem;
        }

        .at-page .at-text-link {
          display: inline-block;
          border-bottom: 1px solid var(--forest);
          padding-bottom: 4px;
          font-size: 0.9rem;
        }

        .at-scope {
          padding: 25px 8%;
          text-align: center;
        }

        .at-page .at-scope p {
          font-size: 0.78rem;
          max-width: 850px;
          margin: auto;
        }

        .at-cta {
          background: var(--forest);
          color: var(--paper);
          text-align: center;
          padding: 75px 8%;
        }

        .at-cta h2 {
          max-width: 850px;
          margin: auto;
        }

        .at-page .at-light-button {
          display: inline-block;
          padding: 14px 25px;
          background: var(--paper);
          color: var(--forest);
          font-size: 0.9rem;
          margin-top: 25px;
        }

        .at-footer {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          padding: 22px 6%;
          font-size: 0.76rem;
        }

        @media (max-width: 1100px) {
          .at-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .at-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 850px) {
          .at-hero,
          .at-tool,
          .at-feature {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .at-hero,
          .at-perspectives,
          .at-tool,
          .at-feature {
            padding-top: 40px;
            padding-bottom: 40px;
          }
        }

        @media (max-width: 550px) {
          .at-grid {
            grid-template-columns: 1fr;
          }

          .at-header nav {
            gap: 12px 16px;
          }
        }
      `}</style>

    </main>
  );
}
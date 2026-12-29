import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Human Design Spaces",
  description:
    "Allied health expertise and architectural visualisation, working collaboratively with architects, designers and project teams.",
};

export default function AboutPage() {
  return (
    <main className="au-page">

      <header className="au-header">
        <Link href="/" className="au-brand">
          <span>Human Design Spaces</span>
          <small>Human-Centred Design & Allied Health Consultancy</small>
        </Link>

        <nav aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/consultancy">Consultancy</Link>
          <Link href="/hospitality">Hospitality</Link>
          <Link href="/healthcare">Healthcare</Link>
          <Link href="/aged-care">Aged Care</Link>
          <Link href="/education">Education</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/about" aria-current="page">About</Link>
          <Link href="/#enquiries" className="au-button">
            Project Enquiries
          </Link>
        </nav>
      </header>

      <section className="au-hero">

        <div>
          <p className="au-eyebrow">About Human Design Spaces</p>

          <h1>
            A complementary perspective.
            A collaborative approach.
          </h1>

          <p className="au-intro">
            Bringing allied health expertise and architectural
            visualisation together to support the people designing
            our environments.
          </p>

          <p>
            Based in Melbourne, Australia, working collaboratively
            with design teams locally and internationally.
          </p>

          <Link href="/consultancy" className="au-button">
            Explore Our Consultancy
          </Link>
        </div>

        <figure>
          <div className="au-hero-image">
            <Image
              src="/images/robyn-hero.webp"
              alt="Robyn Papworth presenting at a professional education event"
              fill
              priority
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>

          <figcaption>
            Robyn Papworth · Lead Allied Health and Design Consultant
          </figcaption>
        </figure>

      </section>

      <section className="au-support">

        <div className="au-support-inner">

          <p className="au-eyebrow">
            Here to work alongside you
          </p>

          <h2>
            You don't need to have all the answers.
          </h2>

          <p>
            Designing for diverse physical, sensory and cognitive needs
            can raise questions that extend beyond the usual design brief.
          </p>

          <p>
            We provide a supportive space to ask those questions.
            Together, we can explore practical design possibilities
            without losing sight of your project's design intent,
            constraints or budget.
          </p>

          <p className="au-statement">
            Our role is to contribute, not criticise.
          </p>

        </div>

      </section>

      <section className="au-profile">

        <div>
          <p className="au-eyebrow">Allied health & interior design</p>

          <h2>Robyn Papworth</h2>

          <div className="au-qualifications">
            <span>Accredited Exercise Physiologist</span>
            <span>Developmental Educator</span>
            <span>Interior Designer</span>
            <span>Qualified Trainer</span>
          </div>
        </div>

        <div>
          <p>
            Practising as an Accredited Exercise Physiologist since
            2009, Robyn brings experience across hospitals, aged care,
            rehabilitation clinics, exercise environments, schools
            and early childhood services.
          </p>

          <p>
            Her work brings an understanding of everyday movement,
            functional independence, motor development, sensory
            regulation and participation into environmental design.
          </p>

          <p>
            Combining this clinical experience with interior design,
            Robyn considers not only how a space looks, but how
            people may experience and use it throughout their lives.
          </p>
        </div>

      </section>

      <section className="au-feature">

        <figure>
          <div className="au-image">
            <Image
              src="/images/consultancy-plan-review.webp"
              alt="Exploratory architectural floor plan illustrating an environmental design review"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>

          <figcaption>
            Illustrative environmental plan review
          </figcaption>
        </figure>

        <div>
          <p className="au-eyebrow">
            Supporting architects and designers
          </p>

          <h2>
            Bring another perspective into the design conversation.
          </h2>

          <p>
            Share your plans, design brief or existing environment.
            We can explore how people might move through the space,
            access its features and participate in everyday activities.
          </p>

          <p>
            Working alongside your team, we help identify priorities,
            explain the human considerations behind them and explore
            responses that fit the project.
          </p>
        </div>

      </section>

      <section className="au-feature au-reverse">

        <figure>
          <div className="au-image">
            <Image
              src="/images/consultancy-functional-detail.webp"
              alt="Illustrative architectural section exploring functional accessibility within a built-in interior feature"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>

          <figcaption>
            Exploratory functional design study
          </figcaption>
        </figure>

        <div>
          <p className="au-eyebrow">
            Architectural visualisation
          </p>

          <h2>
            See the possibilities, not just the recommendations.
          </h2>

          <p>
            When a design idea is difficult to communicate through
            words or annotations alone, Rob brings architectural
            visualisation expertise to the collaboration.
          </p>

          <p>
            We can help translate design discussions into visual
            concepts that allow project teams and stakeholders
            to explore and communicate potential solutions.
          </p>

          <div className="au-capabilities">
            <span>Architectural visualisation</span>
            <span>3D rendering</span>
            <span>Interactive 360° presentations</span>
            <span>Joinery and cabinetry visualisation</span>
            <span>Commercial interior concepts</span>
          </div>

        </div>

      </section>

      <section className="au-collaboration">

        <div className="au-section-heading">
          <p className="au-eyebrow">Working together</p>

          <h2>
            Support that fits your project.
          </h2>
        </div>

        <div className="au-grid">

          <article>
            <h3>A fresh perspective</h3>

            <p>
              Bring us into an existing project when you need
              focused allied health-informed design input.
            </p>
          </article>

          <article>
            <h3>Ongoing collaboration</h3>

            <p>
              Involve us throughout the design process to explore
              evolving ideas, challenges and design opportunities.
            </p>
          </article>

          <article>
            <h3>Visual exploration</h3>

            <p>
              Incorporate architectural visualisation support
              when concepts need to be communicated more clearly.
            </p>
          </article>

        </div>

        <Link href="/consultancy" className="au-button">
          Explore Consultancy Services
        </Link>

        <p className="au-scope">
          Our work complements the expertise of architects, engineers,
          accessibility consultants and other project professionals.
          Clinical design consultancy and exploratory visualisations
          do not replace project-specific regulatory advice,
          technical documentation or compliance certification.
        </p>

      </section>

      <section className="au-cta">

        <h2>
          Let's brainstorm your project's needs together.
        </h2>

        <p>
          Whether you have an early sketch or an established design,
          we welcome the opportunity to collaborate.
        </p>

        <Link href="/#enquiries" className="au-light-button">
          Project Enquiries
        </Link>

      </section>

      <footer className="au-footer">
        <Link href="/">Human Design Spaces</Link>
        <span>Melbourne, Australia · International consultancy</span>
      </footer>

      <style>{`
        .au-page {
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

        .au-page * {
          box-sizing: border-box;
        }

        .au-page h1,
        .au-page h2,
        .au-page h3 {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 400;
          line-height: 1.16;
          letter-spacing: -0.035em;
          margin: 0;
        }

        .au-page h1 {
          font-size: clamp(2.8rem, 4.8vw, 5rem);
        }

        .au-page h2 {
          font-size: clamp(2rem, 3.5vw, 3.5rem);
        }

        .au-page h3 {
          font-size: clamp(1.5rem, 2.4vw, 2.1rem);
        }

        .au-page p {
          color: var(--muted);
          font-size: 1rem;
          margin: 18px 0;
        }

        .au-page a {
          color: inherit;
          text-decoration: none;
        }

        .au-page a:focus-visible {
          outline: 3px solid #697d65;
          outline-offset: 5px;
        }

        .au-page figure {
          margin: 0;
          min-width: 0;
        }

        .au-page figcaption {
          font-size: 0.76rem;
          color: var(--muted);
          padding-top: 9px;
        }

        .au-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 24px;
          padding: 24px 4%;
          border-bottom: 1px solid var(--line);
        }

        .au-brand {
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        .au-brand span {
          font-family: Georgia, serif;
          font-size: 1.55rem;
        }

        .au-brand small {
          font-size: 0.65rem;
          color: var(--muted);
        }

        .au-header nav {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 18px;
          font-size: 0.82rem;
        }

        .au-header nav a:hover,
        .au-header nav a[aria-current="page"] {
          text-decoration: underline;
          text-underline-offset: 6px;
        }

        .au-page .au-button {
          display: inline-block;
          background: var(--forest);
          color: white;
          padding: 13px 23px;
          border-radius: 2px;
          font-size: 0.85rem;
        }

        .au-page .au-button:hover {
          background: #41604e;
        }

        .au-hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 6%;
          padding: 55px 6% 65px;
        }

        .au-page .au-eyebrow {
          text-transform: uppercase;
          letter-spacing: 0.16em;
          font-size: 0.7rem;
          font-weight: 600;
          margin: 0 0 20px;
        }

        .au-page .au-intro {
          font-size: 1.2rem;
          max-width: 580px;
          margin: 25px 0;
        }

        .au-hero-image {
          position: relative;
          aspect-ratio: 1.3;
          background: var(--stone);
        }

        .au-hero-image img {
          object-fit: cover;
          object-position: 50% 40%;
        }

        .au-support {
          background: var(--sage);
          padding: 65px 8%;
        }

        .au-support-inner {
          max-width: 850px;
          margin: auto;
          text-align: center;
        }

        .au-support-inner p {
          max-width: 740px;
          margin-left: auto;
          margin-right: auto;
        }

        .au-page .au-statement {
          font-family: Georgia, serif;
          font-size: clamp(1.5rem, 2.5vw, 2rem);
          font-style: italic;
          color: var(--forest);
          margin: 28px auto 0;
        }

        .au-profile {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 8%;
          padding: 70px 8%;
        }

        .au-qualifications {
          display: flex;
          flex-direction: column;
          margin-top: 25px;
        }

        .au-qualifications span {
          padding: 10px 0;
          border-bottom: 1px solid var(--line);
          font-size: 1rem;
        }

        .au-feature {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 7%;
          padding: 60px 6%;
          background: #edf1e9;
        }

        .au-image {
          position: relative;
          aspect-ratio: 1.5;
          background: var(--stone);
        }

        .au-image img {
          object-fit: contain;
        }

        .au-reverse {
          background: var(--stone);
          grid-template-columns: 0.9fr 1.1fr;
        }

        .au-reverse figure {
          grid-column: 2;
          grid-row: 1;
        }

        .au-reverse > div {
          grid-column: 1;
          grid-row: 1;
        }

        .au-capabilities {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 25px;
        }

        .au-capabilities span {
          border: 1px solid #b9c5b5;
          padding: 7px 11px;
          font-size: 0.8rem;
        }

        .au-collaboration {
          text-align: center;
          padding: 70px 6%;
        }

        .au-section-heading {
          max-width: 850px;
          margin: 0 auto 40px;
        }

        .au-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 35px;
          max-width: 1250px;
          margin: 0 auto 35px;
          text-align: left;
        }

        .au-grid article {
          border-top: 1px solid var(--line);
          padding-top: 24px;
        }

        .au-page .au-scope {
          max-width: 850px;
          margin: 30px auto 0;
          font-size: 0.78rem;
        }

        .au-cta {
          background: var(--forest);
          color: var(--paper);
          text-align: center;
          padding: 75px 8%;
        }

        .au-cta h2 {
          max-width: 850px;
          margin: auto;
        }

        .au-page .au-cta p {
          color: #e0e9dc;
        }

        .au-page .au-light-button {
          display: inline-block;
          background: var(--paper);
          color: var(--forest);
          padding: 14px 25px;
          font-size: 0.9rem;
          margin-top: 10px;
        }

        .au-footer {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          padding: 22px 6%;
          font-size: 0.76rem;
        }

        @media (max-width: 1100px) {
          .au-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media (max-width: 800px) {
          .au-hero,
          .au-profile,
          .au-feature,
          .au-grid {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .au-reverse figure,
          .au-reverse > div {
            grid-column: auto;
            grid-row: auto;
          }

          .au-header nav {
            gap: 12px 16px;
          }

          .au-hero,
          .au-feature,
          .au-profile,
          .au-support,
          .au-collaboration {
            padding-top: 40px;
            padding-bottom: 40px;
          }
        }
      `}</style>

    </main>
  );
}
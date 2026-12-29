import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Early Childhood & Education | Human Design Spaces",
  description:
    "Developmentally informed environmental design consultancy for early childhood services, schools and learning environments.",
};

export default function EducationPage() {
  return (
    <main className="ed-page">

      <header className="ed-header">
        <Link href="/" className="ed-brand">
          <span>Human Design Spaces</span>
          <small>Human-Centred Design & Allied Health Consultancy</small>
        </Link>

        <nav aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/consultancy">Consultancy</Link>
          <Link href="/hospitality">Hospitality</Link>
          <Link href="/healthcare">Healthcare</Link>
          <Link href="/aged-care">Aged Care</Link>
          <Link href="/education" aria-current="page">Education</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/#enquiries" className="ed-button">
            Project Enquiries
          </Link>
        </nav>
      </header>

      <section className="ed-hero">
        <div>
          <p className="ed-eyebrow">Early Childhood & Education</p>

          <h1>
            Design for childhood, not just the classroom.
          </h1>

          <p className="ed-intro">
            Understanding how children move, explore, regulate,
            connect and participate within their learning environments.
          </p>

          <Link href="/consultancy" className="ed-button">
            Explore Consultancy
          </Link>
        </div>

        <figure>
          <div className="ed-image ed-hero-image">
            <Image
              src="/images/early-childhood-garden.webp"
              alt="Axonometric exploratory design of an early childhood outdoor learning environment"
              fill
              priority
              sizes="(max-width: 850px) 100vw, 55vw"
            />
          </div>

          <figcaption>
            Exploratory design concept · Outdoor learning
          </figcaption>
        </figure>
      </section>

      <section className="ed-section">

        <div className="ed-heading">
          <p className="ed-eyebrow">Developmentally informed design</p>

          <h2>
            Children experience environments with their whole bodies.
          </h2>
        </div>

        <div className="ed-grid">

          <article>
            <figure>
              <div className="ed-image">
                <Image
                  src="/images/early-childhood-infant-library.webp"
                  alt="Exploratory infant learning environment with low-level resources and floor-based play opportunities"
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                />
              </div>

              <figcaption>
                Exploratory design study · Infant learning
              </figcaption>
            </figure>

            <h3>Movement begins before walking.</h3>

            <p>
              Consider how infants can reach, roll, crawl,
              explore and interact with educators from floor level.
            </p>
          </article>

          <article>
            <figure>
              <div className="ed-image">
                <Image
                  src="/images/early-childhood-sensory-garden.webp"
                  alt="Exploratory early learning garden incorporating varied natural play experiences"
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                />
              </div>

              <figcaption>
                Exploratory design study · Sensory garden
              </figcaption>
            </figure>

            <h3>A garden that invites exploration.</h3>

            <p>
              Explore opportunities for balance, coordination,
              motor planning, sensory experiences and imaginative play.
            </p>
          </article>

        </div>
      </section>

      <section className="ed-feature">

        <figure>
          <div className="ed-image">
            <Image
              src="/images/infant-development-environment.webp"
              alt="Architectural section exploring indoor and outdoor infant developmental environments"
              fill
              sizes="(max-width: 850px) 100vw, 50vw"
            />
          </div>

          <figcaption>
            Exploratory design study · Developmental environments
          </figcaption>
        </figure>

        <div>
          <p className="ed-eyebrow">
            Motor development & sensory regulation
          </p>

          <h2>
            The environment should grow with the child.
          </h2>

          <p>
            Consider opportunities for postural control,
            gross motor development, bilateral coordination,
            spatial awareness and independent exploration.
          </p>

          <p>
            Balance opportunities for active movement with
            quieter spaces for rest, connection and co-regulation.
          </p>

        </div>

      </section>

      <section className="ed-principle">

        <h2>
          When children spend much of their day away from home,
          how can we create environments that feel more like home?
        </h2>

      </section>

      <section className="ed-section">

        <div className="ed-heading">
          <p className="ed-eyebrow">
            Beyond the play environment
          </p>

          <h2>Consider the entire learning journey.</h2>
        </div>

        <div className="ed-text-grid">

          <article>
            <h3>Arrival and transitions</h3>
            <p>
              Explore how children and families move between
              reception, learning spaces and outdoor environments.
            </p>
          </article>

          <article>
            <h3>Everyday independence</h3>
            <p>
              Consider access to belongings, drinking water,
              learning materials and everyday routines.
            </p>
          </article>

          <article>
            <h3>Educator environments</h3>
            <p>
              Consider supervision, repeated physical demands,
              movement pathways and opportunities to connect
              with children at different heights.
            </p>
          </article>

        </div>

      </section>

      <section className="ed-review">

        <div>
          <p className="ed-eyebrow">Example environmental review</p>

          <h2>From observation to design recommendations.</h2>

          <p>
            Explore an example of how developmental knowledge
            can inform the review of an early childhood foyer,
            including circulation and everyday transitions.
          </p>

          <a
            href="/pdf/early-childhood-foyer-review.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="ed-button"
          >
            View Example Review (PDF)
          </a>
        </div>

        <div>
          <p className="ed-eyebrow">Professional perspective</p>

          <h3>
            Developmental education meets interior design.
          </h3>

          <p>
            Robyn Papworth brings together her experience as an
            Accredited Exercise Physiologist, Developmental Educator,
            Interior Designer and qualified Trainer.
          </p>

          <p>
            Drawing on experience in schools and early childhood
            services, her consultancy considers both the physical
            environment and the people using it.
          </p>

          <Link href="/#about" className="ed-text-link">
            Meet Robyn Papworth
          </Link>

        </div>

      </section>

      <section className="ed-consultancy">

        <p className="ed-eyebrow">Working together</p>

        <h2>Review an existing environment or inform a new design.</h2>

        <div className="ed-grid ed-service-grid">

          <article>
            <h3>Environmental design review</h3>
            <p>
              Developmentally informed recommendations for an agreed
              existing environment or proposed architectural concept.
            </p>
          </article>

          <article>
            <h3>Specialist project consultancy</h3>
            <p>
              Collaborative input for architects, developers,
              education providers and landscape designers.
            </p>
          </article>

        </div>

        <Link href="/consultancy" className="ed-button">
          Explore Consultancy Services
        </Link>

        <p className="ed-scope">
          Illustrations are exploratory design concepts, not completed
          client projects or verified technical drawings. Consultancy
          complements project-specific safety, accessibility, regulatory
          and professional assessments.
        </p>

      </section>

      <section className="ed-cta">
        <h2>Let's brainstorm your project's needs together.</h2>

        <p>
          Melbourne, Australia · Available for international consultancy
        </p>

        <Link href="/#enquiries" className="ed-light-button">
          Project Enquiries
        </Link>
      </section>

      <footer className="ed-footer">
        <Link href="/">Human Design Spaces</Link>
        <span>Human-Centred Design & Allied Health Consultancy</span>
      </footer>

      <style>{`
        .ed-page {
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

        .ed-page * { box-sizing: border-box; }

        .ed-page h1,
        .ed-page h2,
        .ed-page h3 {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 400;
          line-height: 1.16;
          letter-spacing: -0.035em;
          margin: 0;
        }

        .ed-page h1 {
          font-size: clamp(2.8rem, 4.8vw, 5rem);
        }

        .ed-page h2 {
          font-size: clamp(2rem, 3.5vw, 3.5rem);
        }

        .ed-page h3 {
          font-size: clamp(1.5rem, 2.5vw, 2.2rem);
        }

        .ed-page p {
          color: var(--muted);
          margin: 18px 0;
          font-size: 1rem;
        }

        .ed-page a {
          color: inherit;
          text-decoration: none;
        }

        .ed-page a:focus-visible {
          outline: 3px solid #697d65;
          outline-offset: 5px;
        }

        .ed-page figure {
          margin: 0;
          min-width: 0;
        }

        .ed-page figcaption {
          color: var(--muted);
          font-size: 0.72rem;
          padding-top: 9px;
        }

        .ed-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 24px;
          padding: 24px 4%;
          border-bottom: 1px solid var(--line);
        }

        .ed-brand {
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        .ed-brand span {
          font-family: Georgia, serif;
          font-size: 1.55rem;
        }

        .ed-brand small {
          color: var(--muted);
          font-size: 0.65rem;
        }

        .ed-header nav {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 18px;
          font-size: 0.82rem;
        }

        .ed-header nav a:hover,
        .ed-header nav a[aria-current="page"] {
          text-decoration: underline;
          text-underline-offset: 6px;
        }

        .ed-page .ed-button {
          display: inline-block;
          background: var(--forest);
          color: white;
          padding: 13px 23px;
          border-radius: 2px;
          font-size: 0.85rem;
        }

        .ed-page .ed-button:hover {
          background: #41604e;
        }

        .ed-hero {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          align-items: center;
          gap: 45px;
          padding: 55px 5% 65px;
        }

        .ed-page .ed-eyebrow {
          text-transform: uppercase;
          letter-spacing: 0.16em;
          font-size: 0.7rem;
          font-weight: 600;
          margin: 0 0 20px;
        }

        .ed-page .ed-intro {
          font-size: 1.17rem;
          max-width: 540px;
          margin: 24px 0;
        }

        .ed-image {
          position: relative;
          aspect-ratio: 1.5;
          background: var(--stone);
        }

        .ed-image img {
          object-fit: contain;
        }

        .ed-hero-image {
          aspect-ratio: 1.28;
        }

        .ed-section {
          padding: 65px 6%;
          border-top: 1px solid var(--line);
        }

        .ed-heading {
          text-align: center;
          max-width: 850px;
          margin: 0 auto 40px;
        }

        .ed-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 28px;
          max-width: 1450px;
          margin: auto;
        }

        .ed-grid h3 {
          margin-top: 18px;
        }

        .ed-grid p {
          max-width: 580px;
          margin-top: 10px;
        }

        .ed-feature {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 7%;
          align-items: center;
          padding: 65px 6%;
          background: var(--sage);
        }

        .ed-principle {
          background: var(--forest);
          color: var(--paper);
          padding: 65px 8%;
          text-align: center;
        }

        .ed-principle h2 {
          max-width: 1050px;
          margin: auto;
        }

        .ed-text-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 35px;
          max-width: 1250px;
          margin: auto;
        }

        .ed-text-grid article {
          border-top: 1px solid var(--line);
          padding-top: 24px;
        }

        .ed-review {
          background: var(--sage);
          padding: 65px 8%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8%;
        }

        .ed-page .ed-text-link {
          border-bottom: 1px solid var(--forest);
          padding-bottom: 4px;
          font-size: 0.9rem;
        }

        .ed-consultancy {
          padding: 70px 6%;
          text-align: center;
        }

        .ed-consultancy h2 {
          max-width: 800px;
          margin: auto;
        }

        .ed-service-grid {
          max-width: 1000px;
          margin: 35px auto;
          text-align: left;
        }

        .ed-service-grid article {
          border-top: 1px solid var(--line);
          padding-top: 12px;
        }

        .ed-page .ed-scope {
          max-width: 850px;
          font-size: 0.78rem;
          margin: 30px auto 0;
        }

        .ed-cta {
          background: var(--forest);
          color: var(--paper);
          text-align: center;
          padding: 75px 8%;
        }

        .ed-cta h2 {
          max-width: 780px;
          margin: auto;
        }

        .ed-page .ed-cta p {
          color: #e0e9dc;
        }

        .ed-page .ed-light-button {
          display: inline-block;
          background: var(--paper);
          color: var(--forest);
          font-size: 0.9rem;
          padding: 14px 25px;
          margin-top: 10px;
        }

        .ed-footer {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 12px;
          padding: 22px 6%;
          font-size: 0.76rem;
        }

        @media (max-width: 1100px) {
          .ed-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media (max-width: 850px) {
          .ed-hero,
          .ed-feature,
          .ed-review {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .ed-hero {
            padding-top: 35px;
          }

          .ed-text-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }

        @media (max-width: 700px) {
          .ed-grid {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .ed-header nav {
            gap: 12px 16px;
          }

          .ed-section,
          .ed-feature,
          .ed-review,
          .ed-consultancy {
            padding-top: 40px;
            padding-bottom: 40px;
          }
        }
      `}</style>

    </main>
  );
}
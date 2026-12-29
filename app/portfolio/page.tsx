import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design Portfolio | Human Design Spaces",
  description:
    "Explore human-centred architectural concepts and environmental design review examples across hospitality, healthcare, aged care and education.",
};

const collections = [
  {
    sector: "Hospitality",
    heading: "An equally enjoyable guest experience.",
    href: "/hospitality",
    studies: [
      {
        image: "/images/hotel-seated-checkin.webp",
        title: "Rethinking the arrival experience",
        description:
          "Exploring seated check-in, companion seating and a quieter arrival experience.",
        alt: "Conceptual hotel reception with seated check-in and companion seating",
      },
      {
        image: "/images/hospitality-buffet-section.webp",
        title: "Independent dining experiences",
        description:
          "Exploring the relationship between seated reach, counter design and independent food service.",
        alt: "Architectural section of a conceptual accessible buffet counter",
      },
    ],
  },
  {
    sector: "Healthcare & Rehabilitation",
    heading: "Understanding human function within healthcare spaces.",
    href: "/healthcare",
    studies: [
      {
        image: "/images/healthcare-rehab-gym.webp",
        title: "Purposeful rehabilitation environments",
        description:
          "Exploring functional movement, equipment organisation and adaptable rehabilitation spaces.",
        alt: "Exploratory architectural design of a rehabilitation gym",
      },
      {
        image: "/images/healthcare-aquarium-accessibility.webp",
        title: "A shared experience at different eye levels",
        description:
          "Considering how people of different heights and mobility needs experience the same environmental feature.",
        alt: "Conceptual aquarium elevation showing standing and seated viewing positions",
      },
    ],
  },
  {
    sector: "Aged Care & Retirement Living",
    heading: "Preserving meaningful participation.",
    href: "/aged-care",
    studies: [
      {
        image: "/images/aged-care-movement-garden.webp",
        title: "Everyday movement through nature",
        description:
          "Exploring purposeful outdoor journeys, supportive handrails and opportunities to rest.",
        alt: "Exploratory aged care garden with outdoor movement pathways and seating",
      },
      {
        image: "/images/aged-care-kitchen-participation.webp",
        title: "Remaining part of everyday life",
        description:
          "Considering opportunities for residents to contribute to familiar kitchen activities.",
        alt: "Conceptual communal kitchen with seated food preparation",
      },
    ],
  },
  {
    sector: "Early Childhood & Education",
    heading: "Designing around developing bodies.",
    href: "/education",
    studies: [
      {
        image: "/images/early-childhood-infant-library.webp",
        title: "Learning from floor level",
        description:
          "Exploring infant movement, everyday discovery and shared educator interactions.",
        alt: "Exploratory infant reading and floor-based learning environment",
      },
      {
        image: "/images/early-childhood-sensory-garden.webp",
        title: "A landscape for developmental exploration",
        description:
          "Considering movement, sensory experiences and imaginative play through natural environments.",
        alt: "Exploratory early childhood sensory garden",
      },
    ],
  },
];

export default function PortfolioPage() {
  return (
    <main className="pf-page">

      <header className="pf-header">
        <Link href="/" className="pf-brand">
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
          <Link href="/portfolio" aria-current="page">Portfolio</Link>
          <Link href="/#enquiries" className="pf-button">
            Project Enquiries
          </Link>
        </nav>
      </header>

      <section className="pf-intro">

        <p className="pf-eyebrow">Design Portfolio</p>

        <h1>Understanding people through design.</h1>

        <p>
          A curated collection of environmental reviews and
          exploratory design studies informed by human movement,
          accessibility, sensory experience and participation.
        </p>

        <div className="pf-intro-links">
          <a href="#review-examples" className="pf-button">
            View Environmental Reviews
          </a>

          <a href="#design-studies" className="pf-outline">
            Explore Design Studies
          </a>
        </div>

      </section>

      <section className="pf-reviews" id="review-examples">

        <div className="pf-heading">
          <p className="pf-eyebrow">
            Examples of our consultancy approach
          </p>

          <h2>From environmental observation to practical recommendations.</h2>
        </div>

        <div className="pf-review-grid">

          <article className="pf-review-card">

            <p className="pf-eyebrow">Hospitality</p>

            <h3>Guest Experience & Human Connection Review</h3>

            <p>
              An example of reviewing the hotel arrival experience
              through functional accessibility, sensory considerations
              and opportunities for human connection.
            </p>

            <a
              href="/pdf/check-in-guest-experience-review.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="pf-text-link"
            >
              View Review Example (PDF)
            </a>

          </article>

          <article className="pf-review-card">

            <p className="pf-eyebrow">Early Childhood</p>

            <h3>Early Childhood Foyer Review</h3>

            <p>
              An example of reviewing circulation, developmental
              needs and everyday transitions within an early
              childhood environment.
            </p>

            <a
              href="/pdf/early-childhood-foyer-review.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="pf-text-link"
            >
              View Review Example (PDF)
            </a>

          </article>

        </div>

      </section>

      <section className="pf-study-intro" id="design-studies">

        <p className="pf-eyebrow">Exploratory design portfolio</p>

        <h2>What could we do differently?</h2>

        <p>
          Independent concepts developed to explore design
          possibilities, rather than examples of completed buildings.
        </p>

      </section>

      {collections.map((collection) => (
        <section className="pf-collection" key={collection.sector}>

          <div className="pf-collection-heading">
            <div>
              <p className="pf-eyebrow">{collection.sector}</p>
              <h2>{collection.heading}</h2>
            </div>

            <Link href={collection.href} className="pf-text-link">
              Explore Sector
            </Link>
          </div>

          <div className="pf-grid">

            {collection.studies.map((study) => (
              <article key={study.title}>

                <figure>
                  <div className="pf-image">
                    <Image
                      src={study.image}
                      alt={study.alt}
                      fill
                      sizes="(max-width: 700px) 100vw, 48vw"
                    />
                  </div>

                  <figcaption>
                    Exploratory design concept
                  </figcaption>
                </figure>

                <h3>{study.title}</h3>
                <p>{study.description}</p>

              </article>
            ))}

          </div>

        </section>
      ))}

      <section className="pf-collaboration">

        <div>
          <p className="pf-eyebrow">Collaborative design</p>

          <h2>
            A clinical perspective alongside architectural expertise.
          </h2>
        </div>

        <div>
          <p>
            Human Design Spaces provides allied health-informed
            environmental design consultancy, with architectural
            visualisation support available where appropriate.
          </p>

          <p>
            We welcome collaboration with architects, interior
            designers, engineers, developers and specialist
            consultants.
          </p>

          <Link href="/consultancy" className="pf-text-link">
            Explore Consultancy
          </Link>
        </div>

      </section>

      <section className="pf-disclaimer">

        <p>
          Design illustrations are independent exploratory concepts,
          including AI-assisted visualisations. They do not represent
          completed client projects, construction documentation or
          verified compliance drawings. Environmental review examples
          demonstrate the consultancy approach rather than certification
          or approval of a design.
        </p>

      </section>

      <section className="pf-cta">

        <h2>Let's brainstorm your project's needs together.</h2>

        <p>
          Melbourne, Australia · Available for international consultancy
        </p>

        <Link href="/#enquiries" className="pf-light-button">
          Project Enquiries
        </Link>

      </section>

      <footer className="pf-footer">
        <Link href="/">Human Design Spaces</Link>
        <span>Human-Centred Design & Allied Health Consultancy</span>
      </footer>

      <style>{`
        .pf-page {
          --paper: #f7f6f0;
          --forest: #304a3c;
          --sage: #dce5d6;
          --stone: #ede9df;
          --muted: #536457;
          --line: #cbd4c6;
          background: var(--paper);
          color: var(--forest);
          font-family: Arial, Helvetica, sans-serif;
          line-height: 1.65;
        }

        .pf-page * {
          box-sizing: border-box;
        }

        .pf-page h1,
        .pf-page h2,
        .pf-page h3 {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 400;
          line-height: 1.16;
          letter-spacing: -0.035em;
          margin: 0;
        }

        .pf-page h1 {
          font-size: clamp(2.8rem, 5vw, 5.1rem);
        }

        .pf-page h2 {
          font-size: clamp(2rem, 3.5vw, 3.5rem);
        }

        .pf-page h3 {
          font-size: clamp(1.5rem, 2.5vw, 2.2rem);
        }

        .pf-page p {
          color: var(--muted);
          margin: 16px 0;
          font-size: 1rem;
        }

        .pf-page a {
          color: inherit;
          text-decoration: none;
        }

        .pf-page a:focus-visible {
          outline: 3px solid #697d65;
          outline-offset: 5px;
        }

        .pf-page figure {
          margin: 0;
          min-width: 0;
        }

        .pf-page figcaption {
          font-size: 0.72rem;
          color: var(--muted);
          padding-top: 9px;
        }

        .pf-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding: 24px 4%;
          border-bottom: 1px solid var(--line);
        }

        .pf-brand {
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        .pf-brand span {
          font-family: Georgia, serif;
          font-size: 1.55rem;
        }

        .pf-brand small {
          font-size: 0.65rem;
          color: var(--muted);
        }

        .pf-header nav {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 18px;
          font-size: 0.82rem;
        }

        .pf-header nav a:hover,
        .pf-header nav a[aria-current="page"] {
          text-decoration: underline;
          text-underline-offset: 6px;
        }

        .pf-page .pf-button {
          display: inline-block;
          background: var(--forest);
          color: white;
          padding: 13px 23px;
          font-size: 0.85rem;
          border-radius: 2px;
        }

        .pf-page .pf-outline {
          display: inline-block;
          border: 1px solid var(--forest);
          padding: 12px 23px;
          font-size: 0.85rem;
          border-radius: 2px;
        }

        .pf-page .pf-button:hover {
          background: #41604e;
        }

        .pf-page .pf-outline:hover {
          background: var(--sage);
        }

        .pf-page .pf-eyebrow {
          text-transform: uppercase;
          letter-spacing: 0.16em;
          font-size: 0.7rem;
          font-weight: 600;
          margin: 0 0 18px;
        }

        .pf-intro {
          text-align: center;
          padding: 55px 6%;
        }

        .pf-intro h1 {
          max-width: 1000px;
          margin: auto;
        }

        .pf-intro p {
          max-width: 700px;
          margin: 22px auto;
        }

        .pf-intro-links {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 25px;
        }

        .pf-reviews {
          background: var(--sage);
          padding: 50px 6%;
        }

        .pf-heading {
          max-width: 900px;
          text-align: center;
          margin: 0 auto 32px;
        }

        .pf-review-grid,
        .pf-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 28px;
          max-width: 1450px;
          margin: auto;
        }

        .pf-review-card {
          background: var(--paper);
          padding: clamp(22px, 3vw, 40px);
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .pf-review-card .pf-text-link {
          margin-top: auto;
        }

        .pf-page .pf-text-link {
          display: inline-block;
          font-size: 0.88rem;
          border-bottom: 1px solid var(--forest);
          padding-bottom: 4px;
        }

        .pf-study-intro {
          text-align: center;
          padding: 55px 6% 15px;
        }

        .pf-study-intro p {
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
        }

        .pf-collection {
          padding: 40px 6% 55px;
          border-bottom: 1px solid var(--line);
        }

        .pf-collection-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 25px;
          max-width: 1450px;
          margin: 0 auto 28px;
        }

        .pf-collection-heading h2 {
          font-size: clamp(1.8rem, 3vw, 2.8rem);
          max-width: 850px;
        }

        .pf-collection-heading .pf-text-link {
          flex-shrink: 0;
        }

        .pf-image {
          position: relative;
          aspect-ratio: 1.55;
          background: var(--stone);
        }

        .pf-image img {
          object-fit: contain;
        }

        .pf-grid h3 {
          margin-top: 17px;
        }

        .pf-grid p {
          max-width: 590px;
          margin-top: 10px;
        }

        .pf-collaboration {
          background: var(--sage);
          padding: 65px 8%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8%;
        }

        .pf-disclaimer {
          padding: 25px 8%;
        }

        .pf-page .pf-disclaimer p {
          font-size: 0.78rem;
          max-width: 1000px;
          text-align: center;
          margin: auto;
        }

        .pf-cta {
          background: var(--forest);
          color: var(--paper);
          text-align: center;
          padding: 75px 8%;
        }

        .pf-cta h2 {
          max-width: 780px;
          margin: auto;
        }

        .pf-page .pf-cta p {
          color: #e0e9dc;
        }

        .pf-page .pf-light-button {
          display: inline-block;
          background: var(--paper);
          color: var(--forest);
          font-size: 0.9rem;
          padding: 14px 25px;
          margin-top: 10px;
        }

        .pf-footer {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 12px;
          padding: 22px 6%;
          font-size: 0.76rem;
        }

        @media (max-width: 1100px) {
          .pf-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media (max-width: 850px) {
          .pf-collaboration {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .pf-collection-heading {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (max-width: 700px) {
          .pf-grid,
          .pf-review-grid {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .pf-header nav {
            gap: 12px 16px;
          }

          .pf-intro,
          .pf-reviews,
          .pf-collection,
          .pf-collaboration {
            padding-top: 35px;
            padding-bottom: 35px;
          }
        }
      `}</style>

    </main>
  );
}
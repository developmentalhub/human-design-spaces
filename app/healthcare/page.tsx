import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Healthcare & Rehabilitation Design | Human Design Spaces",
  description:
    "Allied health-informed environmental design consultancy for hospitals, rehabilitation clinics and healthcare environments.",
};

const studies = [
  {
    title: "Supporting everyday independence",
    image: "/images/healthcare-patient-independence.webp",
    alt: "Exploratory hospital patient bedroom and bathroom design",
    text: "Consider how patients can dress, transfer, reach belongings and participate in everyday activities with appropriate support.",
  },
  {
    title: "Movement with purpose",
    image: "/images/healthcare-rehab-gym.webp",
    alt: "Exploratory architectural illustration of a rehabilitation gym",
    text: "Explore opportunities for balance, strength, gait training and functional movement within adaptable rehabilitation environments.",
  },
  {
    title: "Designing for developing bodies",
    image: "/images/healthcare-paediatric-room.webp",
    alt: "Exploratory design of a paediatric consultation and developmental assessment room",
    text: "Consider opportunities for movement, sensory exploration, developmental assessment and meaningful family participation.",
  },
  {
    title: "A shared experience at different eye levels",
    image: "/images/healthcare-aquarium-accessibility.webp",
    alt: "Architectural elevation of a built-in aquarium viewed by children, a wheelchair user and a standing adult",
    text: "Consider eye level, approach space and viewing positions so children, wheelchair users and standing adults can enjoy environmental features together.",
  },
  {
    title: "Waiting with dignity",
    image: "/images/healthcare-waiting.webp",
    alt: "Architectural concept of a healthcare waiting environment",
    text: "Offer choices in seating, privacy and proximity to others, recognising that every patient arrives with different needs.",
  },
  {
    title: "Finding your way",
    image: "/images/healthcare-wayfinding.webp",
    alt: "Axonometric concept illustrating connected healthcare spaces",
    text: "Consider cognitive demands, recognisable landmarks and intuitive journeys through unfamiliar environments.",
  },
  {
    title: "Permission to pause",
    image: "/images/fatigue-rest-opportunities.webp",
    alt: "Healthcare corridor concept incorporating opportunities to rest",
    text: "Make rest part of the journey for people experiencing fatigue, pain or reduced mobility.",
  },
  {
    title: "Caring for families",
    image: "/images/healthcare-family-retreat.webp",
    alt: "Exploratory design of a hospital family retreat",
    text: "Consider the emotional and physical demands experienced by families and caregivers during hospital visits.",
  },
];

export default function HealthcarePage() {
  return (
    <main className="healthcare-page">
      <header className="hc-header">
        <Link href="/" className="hc-brand">
          <span>Human Design Spaces</span>
          <small>Human-Centred Design & Allied Health Consultancy</small>
        </Link>

        <nav aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/consultancy">Consultancy</Link>
          <Link href="/hospitality">Hospitality</Link>
          <Link href="/healthcare" aria-current="page">Healthcare</Link>
          <Link href="/aged-care">Aged Care</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/#about">About</Link>
          <Link href="/#enquiries" className="hc-nav-button">
            Project Enquiries
          </Link>
        </nav>
      </header>

      <section className="hc-hero">
        <div className="hc-hero-copy">
          <p className="hc-eyebrow">Healthcare & Rehabilitation</p>

          <h1>The environment is part of the patient experience.</h1>

          <p className="hc-intro">
            Understanding how people move, recover, navigate, rest
            and participate within healthcare environments.
          </p>

          <p>
            An allied health perspective for hospitals, rehabilitation
            clinics and multidisciplinary healthcare spaces.
          </p>

          <Link href="/consultancy" className="hc-button">
            Explore Consultancy
          </Link>
        </div>

        <figure className="hc-hero-figure">
          <div className="hc-hero-image">
            <Image
              src="/images/healthcare-foyer.webp"
              alt="Exploratory healthcare foyer design with natural materials, integrated greenery and varied seating"
              fill
              priority
              sizes="(max-width: 850px) 100vw, 58vw"
            />
          </div>
          <figcaption>
            Exploratory design concept · Healthcare arrival experience
          </figcaption>
        </figure>
      </section>

      <section className="hc-section">
        <div className="hc-section-heading">
          <p className="hc-eyebrow">Design through an allied health lens</p>
          <h2>Designing for the realities of healthcare.</h2>
        </div>

        <div className="hc-study-grid">
          {studies.map((study) => (
            <article className="hc-study" key={study.title}>
              <figure>
                <div className="hc-study-image">
                  <Image
                    src={study.image}
                    alt={study.alt}
                    fill
                    sizes="(max-width: 700px) 100vw, 48vw"
                  />
                </div>
                <figcaption>Exploratory design concept</figcaption>
              </figure>

              <h3>{study.title}</h3>
              <p>{study.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="hc-feature hc-sage">
        <figure>
          <div className="hc-feature-image">
            <Image
              src="/images/functional-movement.webp"
              alt="Illustrated studies of sitting, standing and supported functional movement"
              fill
              sizes="(max-width: 850px) 100vw, 50vw"
            />
          </div>
          <figcaption>Exploratory functional movement study</figcaption>
        </figure>

        <div className="hc-feature-copy">
          <p className="hc-eyebrow">Functional accessibility</p>

          <h2>Can a person use the space, not just enter it?</h2>

          <p>
            Sitting down. Standing up. Transferring between surfaces.
            Reaching belongings. Moving alongside a support person.
          </p>

          <p>
            These everyday activities provide a valuable starting point
            for reviewing furniture, circulation, joinery and spatial layouts.
          </p>
        </div>
      </section>

      <section className="hc-feature hc-reverse">
        <figure>
          <div className="hc-feature-image">
            <Image
              src="/images/sensory-regulation.webp"
              alt="Architectural section exploring different sensory experiences within connected interior spaces"
              fill
              sizes="(max-width: 850px) 100vw, 50vw"
            />
          </div>
          <figcaption>Exploratory sensory environment study</figcaption>
        </figure>

        <div className="hc-feature-copy">
          <p className="hc-eyebrow">Sensory experience</p>

          <h2>Not everyone experiences a space in the same way.</h2>

          <p>
            Lighting, acoustics, movement, visual complexity and
            proximity to others can shape a person's experience.
          </p>

          <p>
            Consider quieter waiting options, predictable transitions
            and meaningful choices within shared healthcare environments.
          </p>
        </div>
      </section>

      <section className="hc-feature hc-stone">
        <figure>
          <div className="hc-feature-image">
            <Image
              src="/images/staff-environmental-ergonomics.webp"
              alt="Conceptual floor plan studies comparing staff circulation patterns"
              fill
              sizes="(max-width: 850px) 100vw, 50vw"
            />
          </div>
          <figcaption>Illustrative staff circulation study</figcaption>
        </figure>

        <div className="hc-feature-copy">
          <p className="hc-eyebrow">Staff environments</p>

          <h2>Care for the people providing care.</h2>

          <p>
            Consider the repeated journeys, reaching, standing
            and physical demands that form part of a working day.
          </p>

          <p>
            Explore staff circulation, equipment placement,
            access to amenities and opportunities for restorative breaks.
          </p>
        </div>
      </section>

      <section className="hc-nature">
        <figure>
          <div className="hc-nature-image">
            <Image
              src="/images/healthcare-courtyard.webp"
              alt="Exploratory hospital courtyard with greenery, sheltered seating and walking paths"
              fill
              sizes="100vw"
            />
          </div>
          <figcaption>
            Exploratory design concept · Healthcare courtyard
          </figcaption>
        </figure>

        <div className="hc-nature-copy">
          <p className="hc-eyebrow">Biophilic design</p>

          <h2>Connection to nature, even during difficult days.</h2>

          <p>
            Garden views from a seated position. Accessible outdoor
            experiences. Sheltered places to rest. Spaces where patients,
            families and staff can spend time together.
          </p>
        </div>
      </section>

      <section className="hc-experience">
        <div>
          <p className="hc-eyebrow">Clinical experience informs design</p>

          <h2>Understanding the person behind the patient.</h2>
        </div>

        <div>
          <p>
            Robyn Papworth brings experience as an Accredited Exercise
            Physiologist, Developmental Educator, Interior Designer
            and qualified Trainer.
          </p>

          <p>
            Her professional experience across hospitals, rehabilitation
            clinics, aged care and exercise environments informs her
            approach to environmental design consultancy.
          </p>

          <Link href="/#about" className="hc-text-link">
            Meet Robyn Papworth
          </Link>
        </div>
      </section>

      <section className="hc-consultancy">
        <p className="hc-eyebrow">Working together</p>
        <h2>From early concepts to existing environments.</h2>

        <div className="hc-services">
          <article>
            <h3>Environmental design review</h3>
            <p>
              An allied health-informed review of an agreed space,
              architectural concept or existing environment.
            </p>
          </article>

          <article>
            <h3>Specialist project consultancy</h3>
            <p>
              Collaborative input alongside architects, interior designers,
              healthcare planners and clinical teams.
            </p>
          </article>
        </div>

        <Link href="/consultancy" className="hc-button">
          Explore Consultancy Services
        </Link>

        <p className="hc-scope">
          Our consultancy complements the work of architects, engineers,
          accessibility specialists, infection prevention teams and other
          relevant professionals. Illustrations are exploratory concepts,
          not completed client projects or verified compliance drawings.
          Project-specific requirements must be independently established
          and verified.
        </p>
      </section>

      <section className="hc-cta">
        <h2>Let's brainstorm your project's needs together.</h2>

        <p>
          Melbourne, Australia · Available for international consultancy
        </p>

        <Link href="/#enquiries" className="hc-light-button">
          Project Enquiries
        </Link>
      </section>

      <footer className="hc-footer">
        <Link href="/">Human Design Spaces</Link>
        <span>Human-Centred Design & Allied Health Consultancy</span>
      </footer>

      <style>{`
        .healthcare-page {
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

        .healthcare-page * {
          box-sizing: border-box;
        }

        .healthcare-page h1,
        .healthcare-page h2,
        .healthcare-page h3 {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 400;
          line-height: 1.16;
          letter-spacing: -0.035em;
          margin: 0;
        }

        .healthcare-page h1 {
          font-size: clamp(2.8rem, 4.8vw, 5.1rem);
        }

        .healthcare-page h2 {
          font-size: clamp(2rem, 3.8vw, 3.5rem);
        }

        .healthcare-page h3 {
          font-size: clamp(1.6rem, 2.5vw, 2.2rem);
        }

        .healthcare-page p {
          color: var(--muted);
          font-size: 1rem;
          margin: 18px 0;
        }

        .healthcare-page a {
          color: inherit;
          text-decoration: none;
        }

        .healthcare-page a:focus-visible {
          outline: 3px solid #879b77;
          outline-offset: 5px;
        }

        .healthcare-page figure {
          margin: 0;
          min-width: 0;
        }

        .healthcare-page figcaption {
          color: var(--muted);
          font-size: 0.72rem;
          padding-top: 9px;
        }

        .hc-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding: 24px 4%;
          border-bottom: 1px solid var(--line);
        }

        .hc-brand {
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        .hc-brand span {
          font-family: Georgia, serif;
          font-size: 1.55rem;
        }

        .hc-brand small {
          font-size: 0.65rem;
          color: var(--muted);
        }

        .hc-header nav {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 20px;
          flex-wrap: wrap;
          font-size: 0.82rem;
        }

        .hc-header nav a:hover,
        .hc-header nav a[aria-current="page"] {
          text-decoration: underline;
          text-underline-offset: 6px;
        }

        .healthcare-page .hc-nav-button,
        .healthcare-page .hc-button {
          display: inline-block;
          background: var(--forest);
          color: white;
          padding: 13px 23px;
          font-size: 0.85rem;
          border-radius: 2px;
        }

        .healthcare-page .hc-button:hover,
        .healthcare-page .hc-nav-button:hover {
          background: #41604e;
        }

        .hc-hero {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          align-items: center;
          gap: 45px;
          padding: 55px 5% 65px;
        }

        .hc-hero-copy {
          max-width: 610px;
        }

        .healthcare-page .hc-eyebrow {
          text-transform: uppercase;
          letter-spacing: 0.16em;
          font-size: 0.7rem;
          font-weight: 600;
          margin: 0 0 20px;
        }

        .healthcare-page .hc-intro {
          font-size: 1.17rem;
          line-height: 1.65;
        }

        .hc-hero-copy .hc-button {
          margin-top: 12px;
        }

        .hc-hero-image {
          position: relative;
          aspect-ratio: 1.28;
          background: var(--stone);
        }

        .hc-hero-image img {
          object-fit: contain;
        }

        .hc-section {
          padding: 65px 6% 85px;
          border-top: 1px solid var(--line);
        }

        .hc-section-heading {
          max-width: 820px;
          margin: 0 auto 40px;
          text-align: center;
        }

        .hc-study-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 48px 28px;
          max-width: 1450px;
          margin: auto;
        }

        .hc-study-image {
          position: relative;
          aspect-ratio: 1.55;
          background: var(--stone);
        }

        .hc-study-image img {
          object-fit: contain;
        }

        .hc-study h3 {
          margin-top: 18px;
        }

        .hc-study p {
          max-width: 580px;
          margin: 10px 0 0;
        }

        .hc-feature {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          padding: 65px 6%;
          gap: 7%;
        }

        .hc-feature-copy {
          max-width: 540px;
        }

        .hc-feature-image {
          position: relative;
          aspect-ratio: 1.5;
        }

        .hc-feature-image img {
          object-fit: contain;
        }

        .hc-sage {
          background: var(--sage);
        }

        .hc-stone {
          background: var(--stone);
        }

        .hc-reverse {
          grid-template-columns: 0.9fr 1.1fr;
        }

        .hc-reverse figure {
          grid-column: 2;
          grid-row: 1;
        }

        .hc-reverse .hc-feature-copy {
          grid-column: 1;
          grid-row: 1;
        }

        .hc-nature {
          padding: 75px 6%;
        }

        .hc-nature-image {
          position: relative;
          aspect-ratio: 2.1;
          background: var(--stone);
        }

        .hc-nature-image img {
          object-fit: contain;
        }

        .hc-nature-copy {
          max-width: 800px;
          text-align: center;
          margin: 40px auto 0;
        }

        .hc-experience {
          background: var(--sage);
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8%;
          padding: 65px 8%;
        }

        .healthcare-page .hc-text-link {
          display: inline-block;
          border-bottom: 1px solid var(--forest);
          padding-bottom: 4px;
          font-size: 0.9rem;
        }

        .hc-consultancy {
          padding: 80px 6%;
          text-align: center;
        }

        .hc-services {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 35px;
          max-width: 1000px;
          margin: 42px auto;
          text-align: left;
        }

        .hc-services article {
          border-top: 1px solid var(--line);
          padding-top: 24px;
        }

        .healthcare-page .hc-scope {
          max-width: 850px;
          margin: 32px auto 0;
          font-size: 0.78rem;
          line-height: 1.7;
        }

        .hc-cta {
          padding: 75px 8%;
          background: var(--forest);
          color: var(--paper);
          text-align: center;
        }

        .hc-cta h2 {
          max-width: 780px;
          margin: auto;
        }

        .healthcare-page .hc-cta p {
          color: #e0e9dc;
        }

        .healthcare-page .hc-light-button {
          display: inline-block;
          background: var(--paper);
          color: var(--forest);
          padding: 14px 25px;
          margin-top: 10px;
          font-size: 0.9rem;
        }

        .hc-footer {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 12px;
          padding: 22px 6%;
          font-size: 0.76rem;
        }

        @media (max-width: 1100px) {
          .hc-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .hc-header nav {
            justify-content: flex-start;
          }

          .hc-hero {
            gap: 25px;
          }
        }

        @media (max-width: 850px) {
          .hc-hero,
          .hc-feature,
          .hc-experience {
            grid-template-columns: 1fr;
          }

          .hc-hero {
            padding-top: 35px;
            gap: 25px;
          }

          .hc-feature {
            gap: 25px;
            padding-top: 40px;
            padding-bottom: 40px;
          }

          .hc-reverse figure,
          .hc-reverse .hc-feature-copy {
            grid-column: auto;
            grid-row: auto;
          }

          .hc-experience {
            gap: 12px;
          }

          .hc-nature-image {
            aspect-ratio: 1.4;
          }
        }

        @media (max-width: 700px) {
          .hc-study-grid,
          .hc-services {
            grid-template-columns: 1fr;
          }

          .hc-header nav {
            gap: 12px 16px;
          }

          .hc-brand small {
            font-size: 0.6rem;
          }

          .hc-section,
          .hc-nature,
          .hc-consultancy {
            padding-top: 45px;
            padding-bottom: 45px;
          }

          .hc-study-grid {
            gap: 35px;
          }
        }
      `}</style>
    </main>
  );
}
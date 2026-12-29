import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aged Care & Retirement Living | Human Design Spaces",
  description:
    "Allied health-informed design consultancy for aged care and retirement living, exploring functional independence, meaningful participation, sensory experience and connection to nature.",
};

const studies = [
  {
    title: "Independence in everyday life",
    image: "/images/aged-care-independence.webp",
    alt: "Architectural illustration of an older person participating in gardening from a seated position",
    text: "Watering plants. Preparing refreshments. Caring for a garden. Consider how the environment can preserve familiar routines and meaningful roles.",
  },
  {
    title: "More than a dining room",
    image: "/images/aged-care-dining.webp",
    alt: "Architectural sectional concept of a shared aged care dining environment",
    text: "Explore supportive seating, accessible dining arrangements and opportunities to eat with friends, family and other residents.",
  },
  {
    title: "A reason to go outside",
    image: "/images/aged-care-garden.webp",
    alt: "Simulated architectural model of an accessible aged care garden",
    text: "Consider purposeful walking routes, sheltered resting places and opportunities to engage with nature throughout the day.",
  },
  {
    title: "Bringing generations together",
    image: "/images/aged-care-intergenerational.webp",
    alt: "Axonometric concept of an intergenerational garden and communal activity spaces",
    text: "Create opportunities for children, families and older adults to share familiar experiences through gardening, movement, play and conversation.",
  },
];

export default function AgedCarePage() {
  return (
    <main className="ac-page">

      <header className="ac-header">
        <Link href="/" className="ac-brand">
          <span>Human Design Spaces</span>
          <small>
            Human-Centred Design & Allied Health Consultancy
          </small>
        </Link>

        <nav aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/consultancy">Consultancy</Link>
          <Link href="/hospitality">Hospitality</Link>
          <Link href="/healthcare">Healthcare</Link>
          <Link href="/aged-care" aria-current="page">Aged Care</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/#about">About</Link>
          <Link href="/#enquiries" className="ac-nav-button">
            Project Enquiries
          </Link>
        </nav>
      </header>

      <section className="ac-hero">
        <div className="ac-hero-copy">
          <p className="ac-eyebrow">
            Aged Care & Retirement Living
          </p>

          <h1>
            A place to live. Not simply a place to receive care.
          </h1>

          <p className="ac-intro">
            Designing environments around independence, identity,
            everyday movement and meaningful connection.
          </p>

          <p>
            An allied health perspective for residential aged care,
            retirement communities and independent living environments.
          </p>

          <Link href="/consultancy" className="ac-button">
            Explore Consultancy
          </Link>
        </div>

        <figure>
          <div className="ac-hero-image">
            <Image
              src="/images/aged-care-hero.webp"
              alt="Exploratory aged care communal interior with natural materials, garden views and shared dining"
              fill
              priority
              sizes="(max-width: 850px) 100vw, 58vw"
            />
          </div>

          <figcaption>
            Exploratory design concept · Communal living
          </figcaption>
        </figure>
      </section>

      <section className="ac-section">

        <div className="ac-section-heading">
          <p className="ac-eyebrow">
            Designing for meaningful participation
          </p>

          <h2>
            What makes a space feel like home?
          </h2>

          <p>
            Familiar activities. Personal choice. A sense of belonging.
          </p>
        </div>

        <div className="ac-study-grid">
          {studies.map((study) => (
            <article className="ac-study" key={study.title}>

              <figure>
                <div className="ac-study-image">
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
              <p>{study.text}</p>

            </article>
          ))}
        </div>
      </section>

            <section className="ac-detail-section" id="everyday-participation">

        <div className="ac-section-heading">

          <p className="ac-eyebrow">
            Designing for everyday participation
          </p>

          <h2>
            Preserve the activities that give life meaning.
          </h2>

        </div>

        <div className="ac-detail-grid">

          <article className="ac-study">

            <figure>
              <div className="ac-study-image">
                <Image
                  src="/images/aged-care-kitchen-participation.webp"
                  alt="Exploratory communal kitchen design showing a wheelchair user participating in food preparation"
                  fill
                  sizes="(max-width: 850px) 100vw, 33vw"
                />
              </div>

              <figcaption>
                Exploratory design study · Communal kitchen
              </figcaption>
            </figure>

            <h3>Participation beyond the dining table.</h3>

            <p>
              Preparing a salad. Washing vegetables. Helping with afternoon tea.
              Design communal kitchens around opportunities to contribute,
              rather than simply receive a meal.
            </p>

          </article>

          <article className="ac-study">

            <figure>
              <div className="ac-study-image">
                <Image
                  src="/images/aged-care-accessible-planter.webp"
                  alt="Exploratory raised garden bed design showing seated gardening"
                  fill
                  sizes="(max-width: 850px) 100vw, 33vw"
                />
              </div>

              <figcaption>
                Exploratory design study · Gardening
              </figcaption>
            </figure>

            <h3>Gardening at different heights.</h3>

            <p>
              Consider seated and standing gardening positions,
              comfortable reach, knee clearance and access
              to gardening equipment.
            </p>

          </article>

          <article className="ac-study">

            <figure>
              <div className="ac-study-image">
                <Image
                  src="/images/aged-care-movement-garden.webp"
                  alt="Exploratory aged care movement garden with paths, seating and supportive handrails"
                  fill
                  sizes="(max-width: 850px) 100vw, 33vw"
                />
              </div>

              <figcaption>
                Exploratory design study · Outdoor movement
              </figcaption>
            </figure>

            <h3>Movement beyond exercise sessions.</h3>

            <p>
              Explore everyday opportunities for movement,
              with supportive handrails, resting places
              and meaningful destinations.
            </p>

          </article>

        </div>

      </section>

      <section className="ac-feature ac-sage">

        <figure>
          <div className="ac-feature-image">
            <Image
              src="/images/functional-movement.webp"
              alt="Illustrated functional movement studies exploring sitting, standing and supported movement"
              fill
              sizes="(max-width: 850px) 100vw, 50vw"
            />
          </div>

          <figcaption>
            Exploratory functional movement study
          </figcaption>
        </figure>

        <div className="ac-feature-copy">
          <p className="ac-eyebrow">
            Functional independence
          </p>

          <h2>
            Even the choice of a chair deserves clinical consideration.
          </h2>

          <p>
            Can the person position their feet comfortably?
            Can they use the armrests to assist with standing?
            Is there room for their walking aid nearby?
          </p>

          <p>
            Furniture selection and placement can be informed by
            individual movement abilities, preferences and support needs.
          </p>

          <p className="ac-highlight">
            Design for the activity, not just the appearance.
          </p>
        </div>
      </section>

      <section className="ac-feature ac-reverse">

        <figure>
          <div className="ac-feature-image">
            <Image
              src="/images/cognitive-wayfinding.webp"
              alt="Conceptual architectural illustration exploring spatial organisation and wayfinding"
              fill
              sizes="(max-width: 850px) 100vw, 50vw"
            />
          </div>

          <figcaption>
            Exploratory cognitive accessibility study
          </figcaption>
        </figure>

        <div className="ac-feature-copy">

          <p className="ac-eyebrow">
            Cognitive accessibility
          </p>

          <h2>
            Finding familiarity in everyday surroundings.
          </h2>

          <p>
            Recognisable destinations. Meaningful landmarks.
            Legible circulation. Thoughtful sensory transitions.
          </p>

          <p>
            Consider how residents with different cognitive and
            sensory needs experience their surroundings, including
            people living with dementia.
          </p>

        </div>
      </section>

      <section className="ac-principle">

        <p className="ac-eyebrow">
          A different perspective on ageing
        </p>

        <h2>
          Independence is not about doing everything alone.
          It is about retaining choice, control and participation.
        </h2>

      </section>

      <section className="ac-living">

        <div className="ac-section-heading">
          <p className="ac-eyebrow">
            Environments across the ageing journey
          </p>

          <h2>
            Supporting different ways of living.
          </h2>
        </div>

        <div className="ac-living-grid">

          <article>
            <h3>Residential aged care</h3>
            <p>
              Personal identity, everyday routines, cognitive
              accessibility and opportunities for meaningful participation.
            </p>
          </article>

          <article>
            <h3>Retirement communities</h3>
            <p>
              Active lifestyles, social connection, adaptable communal
              spaces and opportunities to remain involved in community life.
            </p>
          </article>

          <article>
            <h3>Independent living</h3>
            <p>
              Functional home environments that consider changing
              mobility, sensory and everyday living needs.
            </p>
          </article>

        </div>

      </section>

      <section className="ac-experience">

        <div>
          <p className="ac-eyebrow">
            Experience beyond interior design
          </p>

          <h2>
            Understanding how people age, move and participate.
          </h2>
        </div>

        <div>
          <p>
            Robyn Papworth brings professional experience in aged care,
            exercise physiology, rehabilitation, developmental education
            and interior design.
          </p>

          <p>
            Her consultancy connects these disciplines to explore
            how environments can respond to changing human abilities
            without losing their warmth, character or individuality.
          </p>

          <Link href="/#about" className="ac-text-link">
            Meet Robyn Papworth
          </Link>
        </div>

      </section>

      <section className="ac-consultancy">

        <p className="ac-eyebrow">
          Working together
        </p>

        <h2>
          Reviewing existing spaces. Informing future developments.
        </h2>

        <div className="ac-services">

          <article>
            <h3>Environmental design review</h3>

            <p>
              Allied health-informed recommendations for an agreed
              existing environment or proposed design.
            </p>
          </article>

          <article>
            <h3>Specialist project consultancy</h3>

            <p>
              Collaborative input alongside architects, developers,
              interior designers, care providers and clinical teams.
            </p>
          </article>

        </div>

        <Link href="/consultancy" className="ac-button">
          Explore Consultancy Services
        </Link>

        <p className="ac-scope">
          Our illustrations are exploratory design concepts, not
          completed client projects or verified compliance drawings.
          Consultancy complements the work of architects, engineers,
          accessibility specialists and clinical teams. Project-specific
          requirements and individual clinical needs must be assessed
          by the relevant professionals.
        </p>

      </section>

      <section className="ac-cta">

        <h2>
          Let's brainstorm your project's needs together.
        </h2>

        <p>
          Melbourne, Australia · Available for international consultancy
        </p>

        <Link href="/#enquiries" className="ac-light-button">
          Project Enquiries
        </Link>

      </section>

      <footer className="ac-footer">
        <Link href="/">Human Design Spaces</Link>

        <span>
          Human-Centred Design & Allied Health Consultancy
        </span>
      </footer>

      <style>{`
        .ac-page {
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

        .ac-page * {
          box-sizing: border-box;
        }

        .ac-page h1,
        .ac-page h2,
        .ac-page h3 {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 400;
          line-height: 1.16;
          letter-spacing: -0.035em;
          margin: 0;
        }

        .ac-page h1 {
          font-size: clamp(2.8rem, 4.8vw, 5.1rem);
        }

        .ac-page h2 {
          font-size: clamp(2rem, 3.8vw, 3.5rem);
        }

        .ac-page h3 {
          font-size: clamp(1.55rem, 2.5vw, 2.2rem);
        }

        .ac-page p {
          color: var(--muted);
          font-size: 1rem;
          margin: 18px 0;
        }

        .ac-page a {
          text-decoration: none;
          color: inherit;
        }

        .ac-page a:focus-visible {
          outline: 3px solid #697d65;
          outline-offset: 5px;
        }

        .ac-page figure {
          margin: 0;
          min-width: 0;
        }

        .ac-page figcaption {
          color: var(--muted);
          padding-top: 9px;
          font-size: 0.72rem;
        }

        .ac-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding: 24px 4%;
          border-bottom: 1px solid var(--line);
        }

        .ac-brand {
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        .ac-brand span {
          font-family: Georgia, serif;
          font-size: 1.55rem;
        }

        .ac-brand small {
          font-size: 0.65rem;
          color: var(--muted);
        }

        .ac-header nav {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
          font-size: 0.82rem;
        }

        .ac-header nav a:hover,
        .ac-header nav a[aria-current="page"] {
          text-decoration: underline;
          text-underline-offset: 6px;
        }

        .ac-page .ac-nav-button,
        .ac-page .ac-button {
          display: inline-block;
          padding: 13px 23px;
          background: var(--forest);
          color: white;
          font-size: 0.85rem;
          border-radius: 2px;
        }

        .ac-page .ac-button:hover,
        .ac-page .ac-nav-button:hover {
          background: #41604e;
        }

        .ac-hero {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          align-items: center;
          gap: 45px;
          padding: 55px 5% 65px;
        }

        .ac-hero-copy {
          max-width: 610px;
        }

        .ac-page .ac-eyebrow {
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          margin: 0 0 20px;
        }

        .ac-page .ac-intro {
          font-size: 1.17rem;
        }

        .ac-hero-copy .ac-button {
          margin-top: 12px;
        }

        .ac-hero-image {
          position: relative;
          aspect-ratio: 1.28;
          background: var(--stone);
        }

        .ac-hero-image img {
          object-fit: contain;
        }

        .ac-section {
          padding: 65px 6% 85px;
          border-top: 1px solid var(--line);
        }

        .ac-section-heading {
          text-align: center;
          max-width: 800px;
          margin: 0 auto 40px;
        }

        .ac-study-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 48px 28px;
          max-width: 1450px;
          margin: auto;
        }

        .ac-study-image {
          position: relative;
          aspect-ratio: 1.55;
          background: var(--stone);
        }

        .ac-study-image img {
          object-fit: contain;
        }

        .ac-study h3 {
          margin-top: 18px;
        }

        .ac-study p {
          max-width: 590px;
          margin: 10px 0 0;
        }

        .ac-feature {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 7%;
          padding: 65px 6%;
        }

        .ac-feature-image {
          position: relative;
          aspect-ratio: 1.5;
        }

        .ac-feature-image img {
          object-fit: contain;
        }

        .ac-feature-copy {
          max-width: 540px;
        }

        .ac-sage {
          background: var(--sage);
        }

        .ac-reverse {
          grid-template-columns: 0.9fr 1.1fr;
        }

        .ac-reverse figure {
          grid-column: 2;
          grid-row: 1;
        }

        .ac-reverse .ac-feature-copy {
          grid-column: 1;
          grid-row: 1;
        }

        .ac-page .ac-highlight {
          font-family: Georgia, serif;
          font-style: italic;
          font-size: 1.5rem;
          color: var(--forest);
          margin-top: 25px;
        }

        .ac-principle {
          background: var(--forest);
          color: var(--paper);
          padding: 70px 10%;
          text-align: center;
        }

        .ac-principle h2 {
          max-width: 1000px;
          margin: auto;
        }

        .ac-page .ac-principle .ac-eyebrow {
          color: #dce5d6;
        }

        .ac-living {
          padding: 75px 6%;
        }

        .ac-living-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 35px;
          max-width: 1250px;
          margin: auto;
        }

        .ac-living-grid article {
          border-top: 1px solid var(--line);
          padding-top: 24px;
        }

        .ac-experience {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8%;
          background: var(--sage);
          padding: 65px 8%;
        }

        .ac-page .ac-text-link {
          display: inline-block;
          border-bottom: 1px solid var(--forest);
          padding-bottom: 4px;
          font-size: 0.9rem;
        }

        .ac-consultancy {
          padding: 80px 6%;
          text-align: center;
        }

        .ac-consultancy h2 {
          max-width: 850px;
          margin: auto;
        }

        .ac-services {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          max-width: 1000px;
          gap: 35px;
          margin: 42px auto;
          text-align: left;
        }

        .ac-services article {
          border-top: 1px solid var(--line);
          padding-top: 24px;
        }

        .ac-page .ac-scope {
          max-width: 850px;
          margin: 32px auto 0;
          font-size: 0.78rem;
          line-height: 1.7;
        }

        .ac-cta {
          text-align: center;
          padding: 75px 8%;
          background: var(--forest);
          color: var(--paper);
        }

        .ac-cta h2 {
          max-width: 780px;
          margin: auto;
        }

        .ac-page .ac-cta p {
          color: #e0e9dc;
        }

        .ac-page .ac-light-button {
          display: inline-block;
          padding: 14px 25px;
          background: var(--paper);
          color: var(--forest);
          font-size: 0.9rem;
          margin-top: 10px;
        }

        .ac-footer {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 12px;
          padding: 22px 6%;
          font-size: 0.76rem;
        }

                .ac-detail-section {
          padding: 65px 6% 75px;
          background: #edf1e9;
          border-top: 1px solid var(--line);
        }

        .ac-detail-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 28px;
          max-width: 1450px;
          margin: auto;
        }

        .ac-detail-grid .ac-study-image {
          aspect-ratio: 1.4;
          background: #f7f6f0;
        }

        .ac-detail-grid h3 {
          font-size: clamp(1.45rem, 2.1vw, 1.95rem);
          line-height: 1.25;
        }

        .ac-detail-grid p {
          font-size: 0.95rem;
        }

        @media (max-width: 850px) {
          .ac-detail-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }

          .ac-detail-section {
            padding: 45px 6%;
          }

          .ac-detail-grid .ac-study-image {
            aspect-ratio: 1.55;
          }
        }

        @media (max-width: 1100px) {
          .ac-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .ac-header nav {
            justify-content: flex-start;
          }

          .ac-hero {
            gap: 25px;
          }
        }

        @media (max-width: 850px) {
          .ac-hero,
          .ac-feature,
          .ac-experience {
            grid-template-columns: 1fr;
          }

          .ac-hero {
            padding-top: 35px;
            gap: 25px;
          }

          .ac-feature {
            gap: 25px;
            padding-top: 40px;
            padding-bottom: 40px;
          }

          .ac-reverse figure,
          .ac-reverse .ac-feature-copy {
            grid-column: auto;
            grid-row: auto;
          }

          .ac-experience {
            gap: 12px;
          }

          .ac-living-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }

        @media (max-width: 700px) {
          .ac-study-grid,
          .ac-services {
            grid-template-columns: 1fr;
          }

          .ac-header nav {
            gap: 12px 16px;
          }

          .ac-brand small {
            font-size: 0.6rem;
          }

          .ac-section,
          .ac-living,
          .ac-consultancy,
          .ac-principle {
            padding-top: 45px;
            padding-bottom: 45px;
          }

          .ac-study-grid {
            gap: 35px;
          }
        }
      `}</style>

    </main>
  );
}
import Image from "next/image";
import Link from "next/link";

const sectors = [
  {
    title: "Hospitality",
    question: "What if arriving felt as welcoming as staying?",
    image: "/images/hotel-seated-checkin.webp",
    alt: "Architectural illustration of a seated hotel check-in with travel companions",
    href: "/hospitality",
    caption: "Exploratory hotel arrival concept",
  },
  {
    title: "Healthcare",
    question: "What if waiting offered more than a place to sit?",
    image: "/images/healthcare-waiting.webp",
    alt: "Architectural illustration of a human-centred healthcare waiting environment",
    href: "/healthcare",
    caption: "Exploratory healthcare concept",
  },
  {
    title: "Aged Care",
    question: "What if everyday environments invited greater independence?",
    image: "/images/aged-care-garden.webp",
    alt: "Simulated architectural study model of an aged care garden",
    href: "/aged-care",
    caption: "Simulated architectural study model",
  },
];

const expertise = [
  {
    title: "Design for human movement.",
    description:
      "Consider strength, balance, reach and everyday independence.",
    image: "/images/functional-movement.webp",
    alt: "Architectural functional seating studies illustrating movement and independence",
  },
  {
    title: "Design for sensory choice.",
    description:
      "Provide opportunities for stimulation, retreat, comfort and connection.",
    image: "/images/sensory-regulation.webp",
    alt: "Architectural section showing environments with different levels of sensory stimulation",
  },
  {
    title: "Design for everyday function.",
    description:
      "Consider the people who work within the environment, as well as those who use it.",
    image: "/images/staff-environmental-ergonomics.webp",
    alt: "Conceptual floor-plan comparisons exploring staff movement and workflow",
  },
];

const services = [
  {
    title: "Review an existing environment.",
    description:
      "Identify functional and sensory opportunities within your existing space.",
  },
  {
    title: "Inform your next design.",
    description:
      "Bring allied health insight into architectural plans and early concepts.",
  },
  {
    title: "Collaborate throughout a project.",
    description:
      "Access specialist research, professional reasoning and practical recommendations.",
  },
];

export default function Home() {
  return (
    <div className="hds">
      <style>{`
        body {
          margin: 0;
        }

        .hds {
          --paper: #f7f6f0;
          --sage: #dce5d6;
          --pale-sage: #edf1e9;
          --stone: #ede9df;
          --olive: #697d65;
          --forest: #304a3c;
          --muted: #536457;
          --line: #cbd4c6;

          background: var(--paper);
          color: var(--forest);
          font-family: Arial, Helvetica, sans-serif;
          line-height: 1.65;
          min-height: 100vh;
        }

        .hds * {
          box-sizing: border-box;
        }

        .hds a {
          color: inherit;
          text-decoration: none;
        }

        .hds a:focus-visible {
          outline: 3px solid #a46430;
          outline-offset: 5px;
        }

        .hds h1,
        .hds h2,
        .hds h3,
        .hds p,
        .hds figure {
          margin: 0;
        }

        .hds h1,
        .hds h2,
        .hds h3 {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 400;
          line-height: 1.12;
          letter-spacing: -0.035em;
        }

        .hds h2 {
          font-size: clamp(32px, 4vw, 55px);
        }

        .hds h3 {
          font-size: clamp(26px, 3vw, 36px);
        }

        .hds-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 25px 6%;
          gap: 25px;
        }

        .hds-logo {
          font-family: Georgia, serif;
          font-size: 32px;
          letter-spacing: -1.8px;
          line-height: 0.95;
        }

        .hds-logo span {
          display: block;
          color: var(--olive);
          font-style: italic;
        }

        .hds-nav {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          flex-wrap: wrap;
          gap: 22px;
          font-size: 13px;
        }

        .hds-nav a:hover {
          text-decoration: underline;
          text-underline-offset: 5px;
        }

        .hds-label {
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 11px;
          color: var(--muted);
          font-weight: 600;
          margin-bottom: 18px !important;
        }

        .hds-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: var(--forest);
          border: 1px solid var(--forest);
          color: white !important;
          padding: 14px 23px;
          font-size: 13px;
          font-weight: 600;
          transition: background 0.2s ease;
        }

        .hds-button:hover {
          background: var(--olive);
        }

        .hds-link {
          display: inline-block;
          font-size: 13px;
          font-weight: 600;
          border-bottom: 1px solid currentColor;
          padding-bottom: 4px;
        }

        .hds-hero {
          display: grid;
          grid-template-columns: 42% 58%;
          min-height: 570px;
          background: var(--sage);
        }

        .hds-hero-copy {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 60px 12%;
        }

        .hds-hero h1 {
          font-size: clamp(44px, 5vw, 82px);
          letter-spacing: -0.055em;
        }

        .hds-hero h1 em {
          color: var(--olive);
          font-weight: 400;
        }

        .hds-hero-description {
          color: var(--muted);
          font-size: 17px;
          max-width: 440px;
          margin-top: 25px !important;
        }

        .hds-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 22px;
          margin-top: 28px;
        }

        .hds-location {
          font-size: 12px;
          color: var(--muted);
          margin-top: 30px !important;
        }

        .hds-hero-figure {
          background: #efede5;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .hds-hero-image {
          position: relative;
          flex: 1;
          min-height: 350px;
        }

        .hds-hero-image img {
          object-fit: cover;
          object-position: center;
        }

        .hds-hero-figure figcaption {
          padding: 12px 24px;
          color: var(--muted);
          font-size: 11px;
          border-top: 1px solid var(--line);
        }

        .hds-section {
          width: 88%;
          max-width: 1450px;
          margin: 0 auto;
          padding: 65px 0;
        }

        .hds-heading {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 45px;
          align-items: end;
          margin-bottom: 35px;
        }

        .hds-heading > p {
          max-width: 450px;
          color: var(--muted);
          font-size: 16px;
        }

        .hds-sector-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 26px;
        }

        .hds-sector-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          min-width: 0;
        }

        .hds-sector-card figure {
          width: 100%;
        }

        .hds-study-image {
          position: relative;
          width: 100%;
          aspect-ratio: 3 / 2;
          overflow: hidden;
          background: #f0ede5;
          border: 1px solid var(--line);
        }

        .hds-study-image img {
          object-fit: contain;
          transition: transform 0.35s ease;
        }

        .hds-sector-card:hover .hds-study-image img {
          transform: scale(1.025);
        }

        .hds-study-caption {
          color: var(--muted);
          font-size: 11px;
          line-height: 1.5;
          margin-top: 10px !important;
        }

        .hds-sector-card .hds-label {
          margin-top: 22px !important;
          margin-bottom: 10px !important;
        }

        .hds-sector-card h3 {
          font-size: 29px;
          margin-bottom: 20px;
        }

        .hds-sector-card .hds-link {
          margin-top: auto;
        }

        .hds-other-sectors {
          margin-top: 35px;
          border-top: 1px solid var(--line);
          padding-top: 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 18px;
        }

        .hds-other-sectors p {
          font-size: 13px;
          color: var(--muted);
          max-width: 750px;
        }

        .hds-expertise {
          background: var(--pale-sage);
          padding: 65px 6%;
        }

        .hds-expertise-inner {
          max-width: 1450px;
          margin: auto;
        }

        .hds-expertise-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 26px;
        }

        .hds-expertise-card h3 {
          font-size: 29px;
          margin: 22px 0 12px;
        }

        .hds-expertise-card p {
          color: var(--muted);
          font-size: 15px;
        }

        .hds-principles {
          display: grid;
          grid-template-columns: 55% 45%;
          background: var(--sage);
          align-items: stretch;
        }

        .hds-principles-figure {
          display: flex;
          flex-direction: column;
          background: #efede5;
        }

        .hds-principles-image {
          position: relative;
          min-height: 360px;
          flex: 1;
        }

        .hds-principles-image img {
          object-fit: contain;
        }

        .hds-principles-figure figcaption {
          color: var(--muted);
          font-size: 11px;
          padding: 12px 24px;
        }

        .hds-principles-copy {
          padding: 55px 11%;
          align-self: center;
        }

        .hds-principles-copy h2 {
          margin-bottom: 23px;
        }

        .hds-principles-copy p:not(.hds-label) {
          color: var(--muted);
          max-width: 500px;
          margin-bottom: 18px;
        }

        .hds-principles-phrase {
          font-family: Georgia, serif;
          font-size: 24px;
          color: var(--forest) !important;
          line-height: 1.4;
        }

        .hds-services-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 30px;
        }

        .hds-service-card {
          border-top: 1px solid var(--olive);
          padding-top: 22px;
        }

        .hds-service-card h3 {
          margin-bottom: 15px;
        }

        .hds-service-card p {
          color: var(--muted);
          font-size: 15px;
        }

        .hds-service-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 24px;
          margin-top: 30px;
        }

        .hds-about {
          background: var(--stone);
          padding: 60px 6%;
        }

        .hds-about-inner {
          max-width: 1450px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 55px;
          align-items: center;
        }

        .hds-portrait {
          position: relative;
          aspect-ratio: 3 / 2;
          background: #e5e2d8;
          overflow: hidden;
        }

        .hds-portrait img {
          object-fit: cover;
          object-position: center;
        }

        .hds-about-copy h2 {
          margin-bottom: 18px;
        }

        .hds-credentials {
          color: var(--forest);
          font-weight: 600;
          font-size: 14px;
          margin-bottom: 20px !important;
          line-height: 1.7;
        }

        .hds-about-copy p:not(.hds-label):not(.hds-credentials) {
          color: var(--muted);
          margin-bottom: 18px;
        }

        .hds-assessment {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          align-items: center;
        }

        .hds-assessment p {
          color: var(--muted);
          font-size: 15px;
        }

        .hds-enquiry {
          background: var(--forest);
          color: var(--paper);
          text-align: center;
          padding: 75px 6%;
        }

        .hds-enquiry .hds-label {
          color: var(--sage);
        }

        .hds-enquiry h2 {
          max-width: 950px;
          margin: 0 auto 20px;
        }

        .hds-enquiry p {
          color: var(--sage);
          max-width: 650px;
          margin: 0 auto 18px;
        }

        .hds-enquiry-status {
          font-size: 12px;
        }

        .hds-footer {
          display: flex;
          justify-content: space-between;
          gap: 25px;
          padding: 35px 6%;
          color: var(--muted);
          font-size: 13px;
        }

        .hds-footer-brand {
          font-family: Georgia, serif;
          color: var(--forest);
          font-size: 27px;
        }

        @media (max-width: 1050px) {
          .hds-header {
            flex-wrap: wrap;
          }

          .hds-nav {
            justify-content: flex-start;
            gap: 17px;
          }

          .hds-hero-copy,
          .hds-principles-copy {
            padding: 45px 8%;
          }

          .hds-about-inner {
            gap: 30px;
          }
        }

        @media (max-width: 700px) {
          .hds-nav {
            font-size: 12px;
            gap: 13px;
          }

          .hds-hero,
          .hds-heading,
          .hds-sector-grid,
          .hds-expertise-grid,
          .hds-principles,
          .hds-services-grid,
          .hds-about-inner,
          .hds-assessment {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .hds-hero-copy,
          .hds-principles-copy {
            padding: 45px 6%;
          }

          .hds-hero-image,
          .hds-principles-image {
            min-height: 0;
            aspect-ratio: 3 / 2;
          }

          .hds-hero-image img {
            object-fit: contain;
          }

          .hds-section {
            padding: 50px 0;
          }

          .hds-expertise,
          .hds-about,
          .hds-enquiry {
            padding: 50px 6%;
          }

          .hds-footer {
            flex-direction: column;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hds * {
            transition: none !important;
          }
        }
      `}</style>

      <header className="hds-header">
        <Link href="/" className="hds-logo">
          human design
          <span>spaces.</span>
        </Link>

        <nav className="hds-nav" aria-label="Main navigation">
          <Link href="/consultancy">Consultancy</Link>
          <a href="#sectors">Sectors</a>
          <Link href="/portfolio">Portfolio</Link>
          <a href="#philosophy">Design Principles</a>
          <a href="#about">About</a>
          <a href="#assessment">Assessment Tools</a>

          <a href="#enquiries" className="hds-button">
            Project Enquiries
          </a>
        </nav>
      </header>

      <main>
        <section className="hds-hero">
          <div className="hds-hero-copy">
            <p className="hds-label">
              Human-Centred Design &amp; Allied Health Consultancy
            </p>

            <h1>
              Understanding people.
              <br />
              <em>Informing spaces.</em>
            </h1>

            <p className="hds-hero-description">
              Bringing allied health expertise into the design
              of environments that support how people move,
              feel, participate and connect.
            </p>

            <div className="hds-actions">
              <Link
                href="/consultancy"
                className="hds-button"
              >
                Explore Our Consultancy
              </Link>

              <Link href="/portfolio" className="hds-link">
                View Portfolio
              </Link>
            </div>

            <p className="hds-location">
              Melbourne, Australia · Working internationally
            </p>
          </div>

          <figure className="hds-hero-figure">
            <div className="hds-hero-image">
              <Image
                src="/images/homepage-hero.webp"
                alt="Architectural concept of a public interior with natural materials, planting and generous circulation"
                fill
                priority
                sizes="(max-width: 700px) 100vw, 58vw"
              />
            </div>

            <figcaption>
              Independent exploratory human-centred design concept.
            </figcaption>
          </figure>
        </section>

        <section className="hds-section" id="sectors">
          <div className="hds-heading">
            <div>
              <p className="hds-label">
                Beyond the Expected
              </p>

              <h2>
                What possibilities are hiding in your environment?
              </h2>
            </div>

            <p>
              Familiar spaces. Different human experiences.
              New opportunities for design.
            </p>
          </div>

          <div className="hds-sector-grid">
            {sectors.map((sector) => (
              <Link
                href={sector.href}
                className="hds-sector-card"
                key={sector.title}
              >
                <figure>
                  <div className="hds-study-image">
                    <Image
                      src={sector.image}
                      alt={sector.alt}
                      fill
                      sizes="(max-width: 700px) 100vw, 30vw"
                    />
                  </div>

                  <figcaption className="hds-study-caption">
                    {sector.caption}
                  </figcaption>
                </figure>

                <p className="hds-label">{sector.title}</p>

                <h3>{sector.question}</h3>

                <span className="hds-link">
                  Explore {sector.title} ↗
                </span>
              </Link>
            ))}
          </div>

          <div className="hds-other-sectors">
            <p>
              Also working across early childhood,
              education, rehabilitation, wellness,
              accessible housing and commercial interiors.
            </p>

            <Link href="/portfolio" className="hds-link">
              Explore Design Concepts ↗
            </Link>
          </div>
        </section>

        <section className="hds-expertise" id="expertise">
          <div className="hds-expertise-inner">
            <div className="hds-heading">
              <div>
                <p className="hds-label">
                  Beyond Aesthetics
                </p>

                <h2>
                  An allied health perspective on
                  the built environment.
                </h2>
              </div>

              <p>
                Understanding how people function helps
                us ask different questions about design.
              </p>
            </div>

            <div className="hds-expertise-grid">
              {expertise.map((item) => (
                <article
                  className="hds-expertise-card"
                  key={item.title}
                >
                  <figure>
                    <div className="hds-study-image">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 700px) 100vw, 30vw"
                      />
                    </div>

                    <figcaption className="hds-study-caption">
                      Exploratory design study
                    </figcaption>
                  </figure>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="hds-principles" id="philosophy">
          <figure className="hds-principles-figure">
            <div className="hds-principles-image">
              <Image
                src="/images/human-centred-principles.webp"
                alt="Axonometric design study showing the relationship between people, natural environments, social spaces and circulation"
                fill
                sizes="(max-width: 700px) 100vw, 55vw"
              />
            </div>

            <figcaption>
              Exploring the relationships between spaces,
              people and nature.
            </figcaption>
          </figure>

          <div className="hds-principles-copy">
            <p className="hds-label">
              Our Design Philosophy
            </p>

            <h2>
              Biophilic design is more than greenery.
            </h2>

            <p>
              Nature, movement, sensory experiences
              and social connection all deserve consideration
              within the built environment.
            </p>

            <p className="hds-principles-phrase">
              Rather than continually asking people to adapt
              to their surroundings, let&apos;s consider how
              their surroundings could better support them.
            </p>
          </div>
        </section>

        <section className="hds-section" id="services">
          <div className="hds-heading">
            <h2>
              Specialist insight.
              Practical opportunities.
            </h2>

            <p>
              Your project vision, complemented by an
              allied health perspective.
            </p>
          </div>

          <div className="hds-services-grid">
            {services.map((service) => (
              <article
                className="hds-service-card"
                key={service.title}
              >
                <h3>{service.title}</h3>

                <p>{service.description}</p>
              </article>
            ))}
          </div>

          <div className="hds-service-actions">
            <Link
              href="/consultancy"
              className="hds-button"
            >
              Explore Consultancy Options
            </Link>

            <Link
              href="/consultancy#sample-reports"
              className="hds-link"
            >
              View Review Examples ↗
            </Link>
          </div>
        </section>

        <section className="hds-about" id="about">
          <div className="hds-about-inner">
            <figure>
              <div className="hds-portrait">
                <Image
                  src="/images/robyn-hero.webp"
                  alt="Robyn Papworth speaking at a professional education event"
                  fill
                  sizes="(max-width: 700px) 100vw, 44vw"
                />
              </div>
            </figure>

            <div className="hds-about-copy">
              <p className="hds-label">
                Founder &amp; Principal Consultant
              </p>

              <h2>Robyn Papworth</h2>

              <p className="hds-credentials">
                Accredited Exercise Physiologist since 2009.
                Developmental Educator. Interior Designer.
                Qualified Trainer.
              </p>

              <p>
                My experience spans hospitals, aged care,
                rehabilitation clinics, gyms, schools and
                early childhood services.
              </p>

              <p>
                A career spent understanding people now
                informs the way I consider environments.
              </p>
            </div>
          </div>
        </section>

        <section
          className="hds-section hds-assessment"
          id="assessment"
        >
          <div>
            <p className="hds-label">
              Environmental Assessment Tools
            </p>

            <h2>
              Understand the environment.
            </h2>
          </div>

          <div>
            <p>
              Interactive resources for exploring human-centred
              environmental design.
            </p>

            <p style={{ marginTop: "12px", fontSize: "12px" }}>
              Assessment tools coming soon.
            </p>
          </div>
        </section>

        <section className="hds-enquiry" id="enquiries">
          <p className="hds-label">
            Project Enquiries
          </p>

          <h2>
            Let&apos;s brainstorm your project&apos;s
            needs together.
          </h2>

          <p>
            Bring another perspective into your next
            design decision.
          </p>

          <p className="hds-enquiry-status">
            Contact details coming soon.
          </p>
        </section>
      </main>

      <footer className="hds-footer">
        <div>
          <p className="hds-footer-brand">
            human design spaces.
          </p>

          <p>
            Human-Centred Design &amp; Allied Health Consultancy
          </p>
        </div>

        <div>
          <p>Melbourne, Australia</p>
          <p>Working internationally</p>
        </div>
      </footer>
    </div>
  );
}
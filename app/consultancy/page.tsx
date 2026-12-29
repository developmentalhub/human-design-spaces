import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Specialist Consultancy | Human Design Spaces",
  description:
    "Allied health-informed environmental design reviews, functional accessibility and specialist project consultancy.",
};

const perspectives = [
  {
    title: "Look beyond the floor plan.",
    description:
      "Understand how people will actually move through and use the environment.",
    image: "/images/consultancy-plan-review.webp",
    alt: "Conceptual architectural floor-plan study",
    caption: "Spatial relationships and circulation",
  },
  {
    title: "Details make the difference.",
    description:
      "Consider reach, movement, comfort, independence and everyday participation.",
    image: "/images/consultancy-functional-detail.webp",
    alt: "Architectural study of accessible joinery and human interaction",
    caption: "Functional design considerations",
  },
  {
    title: "Make everyday work easier.",
    description:
      "Consider how the environment shapes staff movement, responsibilities and workflow.",
    image: "/images/staff-environmental-ergonomics.webp",
    alt: "Comparative floor-plan study of staff circulation",
    caption: "Environmental ergonomics",
  },
];

const steps = [
  {
    title: "Share your vision",
    description: "Your environment. Your priorities.",
  },
  {
    title: "Define our role",
    description: "Agree on the scope, deliverables and fee.",
  },
  {
    title: "Receive specialist insight",
    description: "Practical recommendations, with clear reasoning.",
  },
  {
    title: "Move forward",
    description: "Take your next design decisions with greater understanding.",
  },
];

export default function ConsultancyPage() {
  return (
    <div className="consultancy">
      <style>{`
        body {
          margin: 0;
        }

        .consultancy {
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

        .consultancy * {
          box-sizing: border-box;
        }

        .consultancy a {
          color: inherit;
          text-decoration: none;
        }

        .consultancy a:focus-visible {
          outline: 3px solid #a46430;
          outline-offset: 5px;
        }

        .consultancy h1,
        .consultancy h2,
        .consultancy h3,
        .consultancy p,
        .consultancy figure {
          margin: 0;
        }

        .consultancy h1,
        .consultancy h2,
        .consultancy h3 {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 400;
          line-height: 1.12;
          letter-spacing: -0.035em;
        }

        .consultancy h2 {
          font-size: clamp(32px, 4vw, 54px);
        }

        .consultancy h3 {
          font-size: clamp(25px, 2.7vw, 36px);
        }

        .cons-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 25px 6%;
          gap: 25px;
        }

        .cons-logo {
          font-family: Georgia, serif;
          font-size: 32px;
          letter-spacing: -1.8px;
          line-height: 0.95;
        }

        .cons-logo span {
          display: block;
          color: var(--olive);
          font-style: italic;
        }

        .cons-nav {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          flex-wrap: wrap;
          gap: 23px;
          font-size: 13px;
        }

        .cons-nav a:hover {
          text-decoration: underline;
          text-underline-offset: 5px;
        }

        .cons-label {
          text-transform: uppercase;
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: 600;
          color: var(--muted);
          margin-bottom: 18px !important;
        }

        .cons-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          padding: 14px 23px;
          background: var(--forest);
          color: white !important;
          border: 1px solid var(--forest);
          font-size: 13px;
          font-weight: 600;
          transition: background 0.2s ease;
        }

        .cons-button:hover {
          background: var(--olive);
        }

        .cons-text-link {
          display: inline-block;
          padding-bottom: 4px;
          border-bottom: 1px solid currentColor;
          font-size: 13px;
          font-weight: 600;
        }

        .cons-hero {
          display: grid;
          grid-template-columns: 43% 57%;
          background: var(--sage);
          align-items: stretch;
        }

        .cons-hero-copy {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 65px 12%;
        }

        .cons-hero h1 {
          font-size: clamp(40px, 4.8vw, 76px);
          letter-spacing: -0.055em;
        }

        .cons-hero h1 em {
          font-weight: 400;
          color: var(--olive);
        }

        .cons-hero-description {
          font-size: 17px;
          color: var(--muted);
          max-width: 450px;
          margin-top: 25px !important;
        }

        .cons-hero-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
          margin-top: 28px;
        }

        .cons-hero-figure {
          background: #efede5;
          display: flex;
          flex-direction: column;
          justify-content: center;
          min-width: 0;
        }

        .cons-hero-image {
          position: relative;
          min-height: 350px;
          flex: 1;
        }

        .cons-hero-image img {
          object-fit: contain;
        }

        .cons-hero-figure figcaption {
          padding: 12px 24px;
          font-size: 11px;
          color: var(--muted);
          border-top: 1px solid var(--line);
        }

        .cons-section {
          width: 88%;
          max-width: 1450px;
          margin: auto;
          padding: 70px 0;
        }

        .cons-intro {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 45px;
          align-items: end;
          margin-bottom: 35px;
        }

        .cons-intro > p {
          color: var(--muted);
          font-size: 16px;
          max-width: 450px;
        }

        .cons-perspective-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 26px;
        }

        .cons-study-image {
          position: relative;
          aspect-ratio: 3 / 2;
          background: #f1efe7;
          border: 1px solid var(--line);
          overflow: hidden;
        }

        .cons-study-image img {
          object-fit: contain;
        }

        .cons-study-caption {
          color: var(--muted);
          font-size: 11px;
          margin-top: 10px !important;
        }

        .cons-perspective h3 {
          font-size: 29px;
          margin: 20px 0 12px;
        }

        .cons-perspective > p {
          color: var(--muted);
          font-size: 15px;
        }

        .cons-pricing {
          background: var(--sage);
          padding: 70px 6%;
        }

        .cons-pricing-inner {
          max-width: 1450px;
          margin: 0 auto;
        }

        .cons-pricing-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 25px;
        }

        .cons-price-card {
          background: var(--paper);
          padding: 38px;
          border: 1px solid var(--line);
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .cons-price-card:nth-child(2) {
          background: var(--stone);
          border-color: #d7d1c4;
        }

        .cons-price-card > h3 {
          margin-bottom: 15px;
        }

        .cons-price-description {
          color: var(--muted);
          font-size: 15px;
        }

        .cons-price {
          font-family: Georgia, serif;
          font-size: clamp(34px, 4vw, 52px);
          line-height: 1.2;
          letter-spacing: -1.5px;
          margin-top: 24px !important;
        }

        .cons-price span {
          display: block;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 12px;
          color: var(--muted);
          letter-spacing: 0;
          margin-top: 8px;
        }

        .cons-deliverables {
          width: 100%;
          margin: 25px 0;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0 20px;
        }

        .cons-deliverable {
          font-size: 14px;
          padding: 15px 0;
          border-top: 1px solid #cbd4c6;
          line-height: 1.5;
        }

        .cons-scope {
          color: var(--muted);
          font-size: 12px;
          margin-bottom: 25px !important;
        }

        .cons-price-card .cons-button {
          margin-top: auto;
        }

        .cons-reports-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 25px;
        }

        .cons-report {
          border-top: 2px solid var(--olive);
          background: var(--stone);
          padding: 32px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .cons-report h3 {
          margin-bottom: 14px;
        }

        .cons-report > p:not(.cons-label) {
          font-size: 15px;
          color: var(--muted);
          margin-bottom: 25px;
        }

        .cons-report .cons-text-link {
          margin-top: auto;
        }

        .cons-report-note {
          color: var(--muted);
          font-size: 12px;
          margin-top: 22px !important;
        }

        .cons-process {
          padding: 65px 6%;
          background: var(--pale-sage);
        }

        .cons-process-inner {
          max-width: 1450px;
          margin: auto;
        }

        .cons-process-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 25px;
          margin-top: 35px;
        }

        .cons-process-step {
          border-top: 1px solid var(--olive);
          padding-top: 20px;
        }

        .cons-process-step h3 {
          font-size: 26px;
          margin-bottom: 12px;
        }

        .cons-process-step p {
          color: var(--muted);
          font-size: 14px;
        }

        .cons-scope-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 45px;
          align-items: start;
        }

        .cons-scope-section p {
          color: var(--muted);
          font-size: 15px;
        }

        .cons-enquiry {
          background: var(--forest);
          color: var(--paper);
          text-align: center;
          padding: 70px 6%;
        }

        .cons-enquiry h2 {
          max-width: 900px;
          margin: 0 auto 20px;
        }

        .cons-enquiry p {
          color: var(--sage);
          max-width: 650px;
          margin: 0 auto 26px;
        }

        .cons-enquiry .cons-button {
          background: var(--paper);
          color: var(--forest) !important;
          border-color: var(--paper);
        }

        .cons-footer {
          display: flex;
          justify-content: space-between;
          gap: 25px;
          padding: 35px 6%;
          font-size: 13px;
          color: var(--muted);
        }

        .cons-footer-brand {
          font-family: Georgia, serif;
          font-size: 27px;
          color: var(--forest);
        }

        @media (max-width: 1050px) {
          .cons-header {
            flex-wrap: wrap;
          }

          .cons-nav {
            justify-content: flex-start;
            gap: 17px;
          }

          .cons-hero-copy {
            padding: 45px 8%;
          }

          .cons-price-card {
            padding: 28px;
          }

          .cons-process-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {
          .cons-nav {
            font-size: 12px;
            gap: 13px;
          }

          .cons-hero,
          .cons-intro,
          .cons-perspective-grid,
          .cons-pricing-grid,
          .cons-reports-grid,
          .cons-scope-section {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .cons-hero-copy {
            padding: 45px 6%;
          }

          .cons-hero-image {
            min-height: 0;
            aspect-ratio: 3 / 2;
          }

          .cons-section {
            padding: 50px 0;
          }

          .cons-pricing,
          .cons-process,
          .cons-enquiry {
            padding: 50px 6%;
          }

          .cons-process-grid {
            grid-template-columns: 1fr 1fr;
          }

          .cons-deliverables {
            grid-template-columns: 1fr;
          }

          .cons-footer {
            flex-direction: column;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .consultancy * {
            transition: none !important;
          }
        }
      `}</style>

      <header className="cons-header">
        <a href="/" className="cons-logo">
          human design
          <span>spaces.</span>
        </a>

        <nav className="cons-nav" aria-label="Main navigation">
          <a href="/">Home</a>

          <a href="/consultancy" aria-current="page">
            Consultancy
          </a>

          <a href="/hospitality">Hospitality</a>
          <a href="/healthcare">Healthcare</a>
          <a href="/aged-care">Aged Care</a>
          <a href="/portfolio">Portfolio</a>
          <a href="/#about">About</a>

          <a href="/#enquiries" className="cons-button">
            Project Enquiries
          </a>
        </nav>
      </header>

      <main>
        <section className="cons-hero">
          <div className="cons-hero-copy">
            <p className="cons-label">
              Specialist Consultancy
            </p>

            <h1>
              Bringing allied health insight into
              <em> your design process.</em>
            </h1>

            <p className="cons-hero-description">
              You understand the building.
              We bring another perspective:
              how people experience it.
            </p>

            <div className="cons-hero-actions">
              <a href="#engagements" className="cons-button">
                Consultancy Options
              </a>

              <a href="#sample-reports" className="cons-text-link">
                View Review Examples
              </a>
            </div>
          </div>

          <figure className="cons-hero-figure">
            <div className="cons-hero-image">
              <Image
                src="/images/consultancy-comparison.webp"
                alt="Illustrative comparison of a conventional waiting environment and a human-centred alternative"
                fill
                priority
                sizes="(max-width: 700px) 100vw, 57vw"
              />
            </div>

            <figcaption>
              Exploratory design comparison. Not a completed client project.
            </figcaption>
          </figure>
        </section>

        <section className="cons-section">
          <div className="cons-intro">
            <h2>
              See the environment differently.
            </h2>

            <p>
              Specialist insight into the relationships
              between people, movement and the built environment.
            </p>
          </div>

          <div className="cons-perspective-grid">
            {perspectives.map((item) => (
              <article
                className="cons-perspective"
                key={item.title}
              >
                <figure>
                  <div className="cons-study-image">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 700px) 100vw, 30vw"
                    />
                  </div>

                  <figcaption className="cons-study-caption">
                    {item.caption} · Exploratory study
                  </figcaption>
                </figure>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cons-pricing" id="engagements">
          <div className="cons-pricing-inner">
            <div className="cons-intro">
              <div>
                <p className="cons-label">
                  Working Together
                </p>

                <h2>
                  Specialist support at the scale you need.
                </h2>
              </div>

              <p>
                A focused review or an ongoing collaboration.
                You choose the scope.
              </p>
            </div>

            <div className="cons-pricing-grid">
              <article className="cons-price-card">
                <h3>Focused Environmental Design Review</h3>

                <p className="cons-price-description">
                  One agreed environment.
                  A clearer understanding of its possibilities.
                </p>

                <p className="cons-price">
                  From $950
                  <span>AUD + GST where applicable</span>
                </p>

                <div className="cons-deliverables">
                  <div className="cons-deliverable">
                    Plan or photograph review
                  </div>

                  <div className="cons-deliverable">
                    Annotated recommendations
                  </div>

                  <div className="cons-deliverable">
                    Allied health design reasoning
                  </div>

                  <div className="cons-deliverable">
                    Prioritised opportunities
                  </div>

                  <div className="cons-deliverable">
                    Short feedback meeting
                  </div>
                </div>

                <p className="cons-scope">
                  One agreed scope and one review pass.
                  Further reviews and additional work are
                  quoted separately.
                </p>

                <a href="/#enquiries" className="cons-button">
                  Enquire About a Review
                </a>
              </article>

              <article className="cons-price-card">
                <h3>Specialist Project Consultancy</h3>

                <p className="cons-price-description">
                  Bring allied health expertise into your
                  project at the stages you need it.
                </p>

                <p className="cons-price">
                  Individually quoted
                  <span>Tailored to your agreed scope</span>
                </p>

                <div className="cons-deliverables">
                  <div className="cons-deliverable">
                    Comprehensive environment reviews
                  </div>

                  <div className="cons-deliverable">
                    Architectural concept reviews
                  </div>

                  <div className="cons-deliverable">
                    Research and clinical reasoning
                  </div>

                  <div className="cons-deliverable">
                    Professional documentation
                  </div>

                  <div className="cons-deliverable">
                    Collaborative design meetings
                  </div>

                  <div className="cons-deliverable">
                    Ongoing review stages
                  </div>
                </div>

                <p className="cons-scope">
                  Responsibilities, deliverables, timing and fee
                  agreed before commencement.
                </p>

                <a href="/#enquiries" className="cons-button">
                  Explore Project Consultancy
                </a>
              </article>
            </div>
          </div>
        </section>

        <section className="cons-section" id="sample-reports">
          <div className="cons-intro">
            <div>
              <p className="cons-label">
                Review Examples
              </p>

              <h2>
                From observation to practical recommendations.
              </h2>
            </div>

            <p>
              See how an allied health perspective can inform
              real design conversations.
            </p>
          </div>

          <div className="cons-reports-grid">
            <article className="cons-report">
              <p className="cons-label">Hospitality</p>

              <h3>Check-in &amp; Guest Experience Review</h3>

              <p>
                Reconsidering the physical and sensory demands
                of a hotel arrival experience.
              </p>

              <a
                href="/pdf/check-in-guest-experience-review.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="cons-text-link"
              >
                View Report (PDF) ↗
              </a>
            </article>

            <article className="cons-report">
              <p className="cons-label">Early Childhood</p>

              <h3>Early Childhood Foyer Review</h3>

              <p>
                Considering movement, everyday transitions
                and developmental opportunities.
              </p>

              <a
                href="/pdf/early-childhood-foyer-review.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="cons-text-link"
              >
                View Report (PDF) ↗
              </a>
            </article>
          </div>

          <p className="cons-report-note">
            Illustrative examples of the consultancy approach.
            Your deliverables are tailored to your own project.
          </p>
        </section>

        <section className="cons-process">
          <div className="cons-process-inner">
            <h2>Your project remains your project.</h2>

            <div className="cons-process-grid">
              {steps.map((step) => (
                <article
                  className="cons-process-step"
                  key={step.title}
                >
                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cons-section cons-scope-section">
          <h2>
            Complementing your existing expertise.
          </h2>

          <p>
            Our allied health-informed recommendations
            complement architects, Interior Designers,
            engineers and access consultants. They do not
            replace technical design, compliance certification
            or individual clinical assessment.
          </p>
        </section>

        <section className="cons-enquiry">
          <h2>
            Let&apos;s brainstorm your project&apos;s
            needs together.
          </h2>

          <p>
            Bring another perspective into your next
            design decision.
          </p>

          <a href="/#enquiries" className="cons-button">
            Start a Project Enquiry
          </a>
        </section>
      </main>

      <footer className="cons-footer">
        <div>
          <p className="cons-footer-brand">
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
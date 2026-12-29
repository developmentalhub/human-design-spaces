      

      import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hospitality & Hotel Design Consultancy | Human Design Spaces",
  description:
    "Allied health-informed hospitality design consultancy, specialising in guest experience, functional accessibility, sensory comfort and human-centred environments.",
};

const experiences = [
  {
    title: "A welcome with greater choice.",
    description:
      "Seated check-in. Space for travel companions. Time to arrive comfortably.",
    image: "/images/hotel-seated-checkin.webp",
    alt: "Architectural illustration of guests using a seated hotel check-in area",
    caption: "Seated arrival experience",
  },
  {
    title: "Independence in the everyday.",
    description:
      "Consider how everyone can access refreshments without relying on assistance.",
    image: "/images/hotel-hydration.webp",
    alt: "Architectural design studies of accessible hotel refreshment cabinetry",
    caption: "Functional hydration station study",
  },
  {
    title: "Some guests need a quieter experience.",
    description:
      "Offer opportunities for retreat, sensory comfort and connection without isolation.",
    image: "/images/hotel-sensory-lounge.webp",
    alt: "Architectural illustration of a quiet hotel library and garden-facing lounge",
    caption: "Sensory-informed guest lounge",
  },
  {
    title: "Nature should be experienced.",
    description:
      "Explore accessible outdoor movement, rest and meaningful social experiences.",
    image: "/images/hotel-courtyard.webp",
    alt: "Simulated miniature architectural study model of a landscaped hotel courtyard",
    caption: "Simulated courtyard study model",
  },
];

const considerations = [
  {
    title: "Arrival",
    description: "Physical demands, waiting and luggage.",
  },
  {
    title: "Navigation",
    description: "Intuitive routes and environmental cues.",
  },
  {
    title: "Participation",
    description: "Shared experiences with travel companions.",
  },
  {
    title: "Regulation",
    description: "Choice, quiet and sensory comfort.",
  },
];

export default function HospitalityPage() {
  return (
    <div className="hospitality">
      <style>{`
        body {
          margin: 0;
        }

        .hospitality {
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

        .hospitality * {
          box-sizing: border-box;
        }

        .hospitality a {
          color: inherit;
          text-decoration: none;
        }

        .hospitality a:focus-visible {
          outline: 3px solid #a46430;
          outline-offset: 5px;
        }

        .hospitality h1,
        .hospitality h2,
        .hospitality h3,
        .hospitality p,
        .hospitality figure {
          margin: 0;
        }

        .hospitality h1,
        .hospitality h2,
        .hospitality h3 {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 400;
          line-height: 1.12;
          letter-spacing: -0.035em;
        }

        .hospitality h2 {
          font-size: clamp(32px, 4vw, 54px);
        }

        .hospitality h3 {
          font-size: clamp(27px, 3vw, 39px);
        }

        .hotel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 25px 6%;
          gap: 25px;
        }

        .hotel-logo {
          font-family: Georgia, serif;
          font-size: 32px;
          letter-spacing: -1.8px;
          line-height: 0.95;
        }

        .hotel-logo span {
          display: block;
          color: var(--olive);
          font-style: italic;
        }

        .hotel-nav {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          flex-wrap: wrap;
          gap: 23px;
          font-size: 13px;
        }

        .hotel-nav a:hover {
          text-decoration: underline;
          text-underline-offset: 5px;
        }

        .hotel-label {
          text-transform: uppercase;
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: 600;
          color: var(--muted);
          margin-bottom: 18px !important;
        }

        .hotel-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 14px 23px;
          background: var(--forest);
          border: 1px solid var(--forest);
          color: white !important;
          font-size: 13px;
          font-weight: 600;
          transition: background 0.2s ease;
        }

        .hotel-button:hover {
          background: var(--olive);
        }

        .hotel-text-link {
          display: inline-block;
          font-size: 13px;
          font-weight: 600;
          padding-bottom: 4px;
          border-bottom: 1px solid currentColor;
        }

        .hotel-hero {
          display: grid;
          grid-template-columns: 42% 58%;
          min-height: 530px;
          background: var(--sage);
        }

        .hotel-hero-copy {
          padding: 65px 12%;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .hotel-hero h1 {
          font-size: clamp(42px, 5vw, 78px);
          letter-spacing: -0.055em;
        }

        .hotel-hero h1 em {
          color: var(--olive);
          font-weight: 400;
        }

        .hotel-hero-description {
          color: var(--muted);
          font-size: 17px;
          margin-top: 25px !important;
          max-width: 450px;
        }

        .hotel-hero-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 18px;
          margin-top: 28px;
        }

        .hotel-hero-figure {
          display: flex;
          flex-direction: column;
          background: #efede5;
          min-width: 0;
        }

        .hotel-hero-image {
          flex: 1;
          position: relative;
          min-height: 350px;
        }

        .hotel-hero-image img {
          object-fit: contain;
        }

        .hotel-hero-figure figcaption {
          font-size: 11px;
          color: var(--muted);
          padding: 12px 24px;
          border-top: 1px solid var(--line);
        }

        .hotel-section {
          width: 88%;
          max-width: 1450px;
          margin: auto;
          padding: 65px 0;
        }

        .hotel-intro {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 45px;
          align-items: end;
          margin-bottom: 35px;
        }

        .hotel-intro > p {
          color: var(--muted);
          font-size: 16px;
          max-width: 450px;
        }

        .hotel-experience-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 42px 28px;
        }

        .hotel-study-image {
          position: relative;
          aspect-ratio: 3 / 2;
          background: #f0ede5;
          border: 1px solid var(--line);
          overflow: hidden;
        }

        .hotel-study-image img {
          object-fit: contain;
        }

        .hotel-study-caption {
          color: var(--muted);
          font-size: 11px;
          margin-top: 10px !important;
        }

        .hotel-experience h3 {
          margin: 20px 0 12px;
        }

        .hotel-experience > p {
          color: var(--muted);
          font-size: 15px;
          max-width: 550px;
        }

        .hotel-journey {
          background: var(--sage);
          display: grid;
          grid-template-columns: 54% 46%;
          align-items: stretch;
        }

        .hotel-journey-figure {
          background: #efede5;
          display: flex;
          flex-direction: column;
        }

        .hotel-journey-image {
          position: relative;
          flex: 1;
          min-height: 350px;
        }

        .hotel-journey-image img {
          object-fit: contain;
        }

        .hotel-journey-figure figcaption {
          padding: 12px 22px;
          font-size: 11px;
          color: var(--muted);
        }

        .hotel-journey-copy {
          padding: 55px 11%;
          align-self: center;
        }

        .hotel-journey-copy h2 {
          margin-bottom: 22px;
        }

        .hotel-journey-copy p {
          color: var(--muted);
          margin-bottom: 18px;
        }

        .hotel-considerations {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 25px;
          margin-top: 30px;
        }

        .hotel-consideration {
          border-top: 1px solid var(--olive);
          padding: 20px 0 0;
        }

        .hotel-consideration h3 {
          font-size: 28px;
          margin-bottom: 12px;
        }

        .hotel-consideration p {
          color: var(--muted);
          font-size: 14px;
        }

        .hotel-report-section {
          background: var(--stone);
          padding: 60px 6%;
        }

        .hotel-report-inner {
          max-width: 1450px;
          margin: auto;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 55px;
          align-items: center;
        }

        .hotel-report {
          background: var(--paper);
          border-top: 2px solid var(--olive);
          padding: 32px;
        }

        .hotel-report h3 {
          margin-bottom: 16px;
        }

        .hotel-report p {
          color: var(--muted);
          font-size: 15px;
          margin-bottom: 22px;
        }

        .hotel-report-note {
          font-size: 12px;
          color: var(--muted);
          margin-top: 20px !important;
        }

        .hotel-service {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          align-items: center;
          gap: 55px;
        }

        .hotel-service h2 {
          margin-bottom: 20px;
        }

        .hotel-service p {
          color: var(--muted);
          max-width: 500px;
        }

        .hotel-review {
          background: var(--pale-sage);
          border: 1px solid var(--line);
          padding: 35px;
        }

        .hotel-review h3 {
          margin-bottom: 18px;
        }

        .hotel-price {
          font-family: Georgia, serif;
          font-size: 40px;
          color: var(--forest) !important;
          line-height: 1.2;
          margin-bottom: 20px !important;
        }

        .hotel-price span {
          display: block;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 12px;
          color: var(--muted);
          margin-top: 8px;
        }

        .hotel-review .hotel-button {
          margin-top: 25px;
        }

        .hotel-enquiry {
          background: var(--forest);
          color: var(--paper);
          padding: 65px 6%;
          text-align: center;
        }

        .hotel-enquiry h2 {
          margin: 0 auto 20px;
          max-width: 950px;
        }

        .hotel-enquiry p {
          color: var(--sage);
          max-width: 650px;
          margin: 0 auto 25px;
        }

        .hotel-enquiry .hotel-button {
          background: var(--paper);
          color: var(--forest) !important;
          border-color: var(--paper);
        }

        .hotel-footer {
          padding: 35px 6%;
          display: flex;
          justify-content: space-between;
          gap: 25px;
          color: var(--muted);
          font-size: 13px;
        }

        .hotel-footer-brand {
          font-family: Georgia, serif;
          font-size: 27px;
          color: var(--forest);
        }

        @media (max-width: 1050px) {
          .hotel-header {
            flex-wrap: wrap;
          }

          .hotel-nav {
            justify-content: flex-start;
            gap: 17px;
          }

          .hotel-hero-copy,
          .hotel-journey-copy {
            padding: 45px 8%;
          }

          .hotel-considerations {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {
          .hotel-nav {
            font-size: 12px;
            gap: 13px;
          }

          .hotel-hero,
          .hotel-intro,
          .hotel-experience-grid,
          .hotel-journey,
          .hotel-report-inner,
          .hotel-service {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .hotel-hero-copy,
          .hotel-journey-copy {
            padding: 45px 6%;
          }

          .hotel-hero-image,
          .hotel-journey-image {
            min-height: 0;
            aspect-ratio: 3 / 2;
          }

          .hotel-section {
            padding: 50px 0;
          }

          .hotel-report-section,
          .hotel-enquiry {
            padding: 50px 6%;
          }

          .hotel-footer {
            flex-direction: column;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hospitality * {
            transition: none !important;
          }
        }

        .hotel-cruise-section {
          background: var(--sage);
          padding: 65px 6%;
        }

        .hotel-expanded-inner {
          max-width: 1450px;
          margin: 0 auto;
        }

        .hotel-feature-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 30px;
        }

        .hotel-feature {
          min-width: 0;
        }

        .hotel-feature h3 {
          font-size: clamp(27px, 3vw, 39px);
          margin: 20px 0 12px;
        }

        .hotel-feature > p {
          font-size: 15px;
          line-height: 1.65;
          color: var(--muted);
          max-width: 580px;
        }

        .hotel-technical-note {
          color: var(--muted);
          font-size: 11px !important;
          line-height: 1.6;
          margin-top: 22px !important;
        }

        .hotel-dimension-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          margin-top: 22px;
          padding: 20px 0;
          border-top: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
        }

        .hotel-dimension-grid strong {
          display: block;
          font-family: Georgia, serif;
          font-weight: 400;
          font-size: clamp(23px, 2.5vw, 34px);
          color: var(--forest);
          letter-spacing: -0.5px;
        }

        .hotel-dimension-grid span {
          display: block;
          color: var(--muted);
          font-size: 11px;
          margin-top: 4px;
        }

        .hotel-restaurant-feature {
          display: grid;
          grid-template-columns: 1.25fr 0.75fr;
          gap: 40px;
          align-items: center;
          border-top: 1px solid var(--line);
          margin-top: 50px;
          padding-top: 45px;
        }

        .hotel-restaurant-copy h3 {
          margin-bottom: 18px;
        }

        .hotel-restaurant-copy > p {
          color: var(--muted);
          font-size: 15px;
        }

        .hotel-restaurant-principles {
          margin-top: 22px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0 18px;
        }

        .hotel-restaurant-principles div {
          border-top: 1px solid var(--line);
          padding: 12px 0;
          font-size: 13px;
          color: var(--forest);
        }

        @media (max-width: 700px) {
          .hotel-cruise-section {
            padding: 50px 6%;
          }

          .hotel-feature-grid,
          .hotel-restaurant-feature {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .hotel-restaurant-feature {
            margin-top: 35px;
            padding-top: 30px;
          }

          .hotel-dimension-grid {
            gap: 8px;
          }
        }

      `}</style>

      <header className="hotel-header">
        <a href="/" className="hotel-logo">
          human design
          <span>spaces.</span>
        </a>

        <nav className="hotel-nav" aria-label="Main navigation">
          <a href="/">Home</a>
          <a href="/consultancy">Consultancy</a>

          <a href="/hospitality" aria-current="page">
            Hospitality
          </a>

          <a href="/healthcare">Healthcare</a>
          <a href="/aged-care">Aged Care</a>
          <a href="/portfolio">Portfolio</a>
          <a href="/#about">About</a>

          <a href="/#enquiries" className="hotel-button">
            Project Enquiries
          </a>
        </nav>
      </header>

      <main>
        <section className="hotel-hero">
          <div className="hotel-hero-copy">
            <p className="hotel-label">
              Hospitality &amp; Hotel Consultancy
            </p>

            <h1>
              The guest experience
              <em> begins before check-in.</em>
            </h1>

            <p className="hotel-hero-description">
              Allied health insight for hotels, resorts, cruise ships and dining environments that
              welcome people with different physical,
              sensory and social needs.
            </p>

            <div className="hotel-hero-actions">
              <a href="/consultancy" className="hotel-button">
                Explore Consultancy
              </a>

              <a
                href="#hotel-review-example"
                className="hotel-text-link"
              >
                View Review Example
              </a>
            </div>
          </div>

          <figure className="hotel-hero-figure">
            <div className="hotel-hero-image">
              <Image
                src="/images/hero-hotel-arrival.webp"
                alt="Architectural concept of a hotel lobby with seated check-in, natural light and inclusive circulation"
                fill
                priority
                sizes="(max-width: 700px) 100vw, 58vw"
              />
            </div>

            <figcaption>
              Independent exploratory hotel arrival concept.
            </figcaption>
          </figure>
        </section>

<section
        id="sensory-garden-retreat"
        style={{
          background: "#dce5d6",
          padding: "clamp(32px, 5vw, 75px) 6%",
          color: "#304a3c",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: "clamp(25px, 5vw, 75px)",
            alignItems: "center",
            maxWidth: "1450px",
            margin: "0 auto",
          }}
        >
          <figure style={{ margin: 0 }}>
            <img
              src="/images/hotel-sensory-garden-retreat.webp"
              alt="Exploratory hotel garden retreat with sheltered seating, natural materials and surrounding greenery"
              loading="lazy"
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                objectFit: "contain",
              }}
            />

            <figcaption
              style={{
                fontSize: "0.75rem",
                color: "#536457",
                paddingTop: "10px",
              }}
            >
              Exploratory design study · Hotel garden retreat
            </figcaption>
          </figure>

          <div>
            <p
              style={{
                fontSize: "0.72rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                fontWeight: 600,
                color: "#536457",
                marginBottom: "18px",
              }}
            >
              Sensory choice in hospitality
            </p>

            <h2
              style={{
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontSize: "clamp(2rem, 3.5vw, 3.4rem)",
                fontWeight: 400,
                lineHeight: 1.15,
                letterSpacing: "-0.035em",
                margin: "0 0 22px",
              }}
            >
              Retreat without isolation.
            </h2>

            <p
              style={{
                color: "#536457",
                fontSize: "1rem",
                lineHeight: 1.75,
                marginBottom: "18px",
              }}
            >
              Not every guest wants to spend their holiday
              in a busy pool area, crowded bar or lively lobby.
            </p>

            <p
              style={{
                color: "#536457",
                fontSize: "1rem",
                lineHeight: 1.75,
              }}
            >
              Offer quieter alternatives where guests can enjoy
              nature, spend time with companions or simply pause.
            </p>

            <p
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "1.45rem",
                fontStyle: "italic",
                lineHeight: 1.4,
                marginTop: "25px",
                color: "#304a3c",
              }}
            >
              Choice should be part of the guest experience.
            </p>
          </div>
        </div>
      </section>


        <section className="hotel-section">
          <div className="hotel-intro">
            <h2>
              One hotel. Many different human experiences.
            </h2>

            <p>
              What feels effortless for one guest may
              present unexpected challenges for another.
            </p>
          </div>

          <div className="hotel-experience-grid">
            {experiences.map((experience) => (
              <article
                className="hotel-experience"
                key={experience.title}
              >
                <figure>
                  <div className="hotel-study-image">
                    <Image
                      src={experience.image}
                      alt={experience.alt}
                      fill
                      sizes="(max-width: 700px) 100vw, 44vw"
                    />
                  </div>

                  <figcaption className="hotel-study-caption">
                    {experience.caption} · Exploratory concept
                  </figcaption>
                </figure>

                <h3>{experience.title}</h3>

                <p>{experience.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="hotel-cruise-section"
          id="cruise-experiences"
        >
          <div className="hotel-expanded-inner">
            <div className="hotel-intro">
              <div>
                <p className="hotel-label">
                  Cruise Ships &amp; Leisure
                </p>

                <h2>
                  A journey doesn&apos;t need to be
                  completed in one go.
                </h2>
              </div>

              <p>
                Consider guests with different energy levels,
                balance abilities and movement tolerances.
              </p>
            </div>

            <div className="hotel-feature-grid">
              <article className="hotel-feature">
                <figure>
                  <div className="hotel-study-image">
                    <Image
                      src="/images/cruise-accessible-promenade.webp"
                      alt="Architectural cruise ship promenade study incorporating handrails and resting opportunities"
                      fill
                      sizes="(max-width: 700px) 100vw, 44vw"
                    />
                  </div>

                  <figcaption className="hotel-study-caption">
                    Cruise ship promenade · Exploratory concept
                  </figcaption>
                </figure>

                <h3>
                  Support along the way.
                </h3>

                <p>
                  Explore integrated handrails along
                  unobstructed walls, with resting
                  opportunities where continuous rails
                  are not practical.
                </p>
              </article>

              <article className="hotel-feature">
                <figure>
                  <div className="hotel-study-image">
                    <Image
                      src="/images/cruise-rest-point.webp"
                      alt="Architectural detail of a cruise ship resting alcove"
                      fill
                      sizes="(max-width: 700px) 100vw, 44vw"
                    />
                  </div>

                  <figcaption className="hotel-study-caption">
                    Integrated rest point · Exploratory concept
                  </figcaption>
                </figure>

                <h3>
                  Make resting part of the experience.
                </h3>

                <p>
                  Supportive armrests, companion seating
                  and space for mobility equipment,
                  without obstructing circulation.
                </p>
              </article>
            </div>

            <p className="hotel-technical-note">
              Conceptual design considerations. Handrail and
              seating arrangements must be coordinated with
              vessel accessibility and escape-route requirements.
            </p>
          </div>
        </section>

        <section
          className="hotel-section"
          id="independent-dining"
        >
          <div className="hotel-intro">
            <div>
              <p className="hotel-label">
                Independent Dining Experiences
              </p>

              <h2>
                Accessibility should offer an equally
                enjoyable experience, not simply
                somewhere available to sit.
              </h2>
            </div>

            <p>
              From selecting food to joining friends at
              the table, consider the entire dining experience.
            </p>
          </div>

          <div className="hotel-feature-grid">
            <article className="hotel-feature">
              <figure>
                <div className="hotel-study-image">
                  <Image
                    src="/images/hospitality-accessible-buffet.webp"
                    alt="Conceptual self-service buffet with forward wheelchair access and reachable food displays"
                    fill
                    sizes="(max-width: 700px) 100vw, 44vw"
                  />
                </div>

                <figcaption className="hotel-study-caption">
                  Independent buffet service · Exploratory concept
                </figcaption>
              </figure>

              <h3>
                Serve yourself, your way.
              </h3>

              <p>
                Reachable food and utensils. Unobstructed
                knee space. Rimmed trays that help reduce
                spills and sliding objects.
              </p>
            </article>

            <article className="hotel-feature">
              <figure>
                <div className="hotel-study-image">
                  <Image
                    src="/images/hospitality-buffet-section.webp"
                    alt="Architectural section exploring counter height, wheelchair approach and knee clearance"
                    fill
                    sizes="(max-width: 700px) 100vw, 44vw"
                  />
                </div>

                <figcaption className="hotel-study-caption">
                  Wheelchair approach and clearance study
                </figcaption>
              </figure>

              <h3>
                Design for the seated experience.
              </h3>

              <p>
                Counter height means little if the person
                cannot move close enough to reach the food.
              </p>

              <div className="hotel-dimension-grid">
                <div>
                  <strong>Reach</strong>
                  <span>Accessible food and utensils.</span>
                </div>

                <div>
                  <strong>Clearance</strong>
                  <span>Unobstructed knee and footplate space.</span>
                </div>

                <div>
                  <strong>Independence</strong>
                  <span>Comfortable approach and self-service.</span>
                </div>
              </div>

              <p className="hotel-technical-note">
                Exploratory design concept. Counter heights,
                reach ranges and clearances require verification
                against applicable accessibility standards,
                project requirements and user needs.
              </p>
            </article>
          </div>

          <article className="hotel-restaurant-feature">
            <figure>
              <div className="hotel-study-image">
                <Image
                  src="/images/hospitality-split-level-restaurant.webp"
                  alt="Architectural sectional perspective of a split-level restaurant with accessible dining on the entry level"
                  fill
                  sizes="(max-width: 700px) 100vw, 55vw"
                />
              </div>

              <figcaption className="hotel-study-caption">
                Split-level restaurant · Exploratory concept
              </figcaption>
            </figure>

            <div className="hotel-restaurant-copy">
              <p className="hotel-label">
                Inclusive Restaurant Design
              </p>

              <h3>
                An equally desirable place to dine.
              </h3>

              <p>
                When restaurants have different floor
                levels, consider how guests can dine
                comfortably with their friends and family.
              </p>

              <div className="hotel-restaurant-principles">
                <div>Step-free arrival</div>
                <div>Space between tables</div>
                <div>Clear wheelchair knee space</div>
                <div>Space for walking frames</div>
                <div>Companion seating</div>
              </div>

              <p className="hotel-technical-note">
                Explore step-free access to all dining levels
                where feasible, alongside project-specific
                accessibility requirements.
              </p>
            </div>
          </article>
        </section>

        <section className="hotel-section">
          <h2>
            Consider the entire guest journey.
          </h2>

          <div className="hotel-considerations">
            {considerations.map((item) => (
              <article
                className="hotel-consideration"
                key={item.title}
              >
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="hotel-report-section"
          id="hotel-review-example"
        >
          <div className="hotel-report-inner">
            <div>
              <p className="hotel-label">
                Consultancy in Practice
              </p>

              <h2>
                Look at a familiar space through another lens.
              </h2>

              <p className="hotel-report-note">
                An example of our review approach,
                rather than a claim of commissioned
                client work.
              </p>
            </div>

            <article className="hotel-report">
              <h3>
                Check-in &amp; Guest Experience Review
              </h3>

              <p>
                Explore practical observations and
                human-centred design considerations
                for the hotel arrival experience.
              </p>

              <a
                href="/pdf/check-in-guest-experience-review.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hotel-text-link"
              >
                View the Review (PDF) ↗
              </a>
            </article>
          </div>
        </section>

        <section className="hotel-section hotel-service">
          <div>
            <p className="hotel-label">
              Working Together
            </p>

            <h2>
              Start with one part of your guest experience.
            </h2>

            <p>
              Your reception, guest lounge, outdoor environment
              or next property development.
              Specialist insight where it matters.
            </p>
          </div>

          <article className="hotel-review">
            <h3>Focused Environmental Design Review</h3>

            <p className="hotel-price">
              From $950
              <span>AUD + GST where applicable</span>
            </p>

            <p>
              Targeted observations, practical recommendations
              and allied health-informed reasoning.
              Larger projects are individually quoted.
            </p>

            <a
              href="/consultancy#engagements"
              className="hotel-button"
            >
              View Consultancy Options
            </a>
          </article>
        </section>

        <section className="hotel-enquiry">
          <h2>
            Let&apos;s brainstorm your project&apos;s
            needs together.
          </h2>

          <p>
            Bring a different perspective to the guest
            experience you want to create.
          </p>

          <a href="/#enquiries" className="hotel-button">
            Start a Project Enquiry
          </a>
        </section>
      </main>

      <footer className="hotel-footer">
        <div>
          <p className="hotel-footer-brand">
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
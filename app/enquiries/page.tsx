import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import EnquiryForm from "./EnquiryForm";

export const metadata: Metadata = {
  title: "Project Enquiries | Human Design Spaces",
  description:
    "Connect with Human Design Spaces for allied health-informed environmental design consultancy and architectural visualisation.",
};

export default function EnquiriesPage() {
  return (
    <main className="en-page">

      <header className="en-header">
        <Link href="/" className="en-brand">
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
          <Link href="/about">About</Link>
          <Link href="/enquiries" aria-current="page">Enquiries</Link>
        </nav>
      </header>

      <section className="en-layout">

        <div className="en-introduction">
          <p className="en-eyebrow">Project Enquiries</p>

          <h1>Let's brainstorm your project's needs together.</h1>

          <p className="en-intro">
            An early idea, an existing environment or a design
            challenge you would like another perspective on.
          </p>

          <p>
            Share a little about your project and where you would
            appreciate our input. You don't need a completed brief
            or a defined scope to start a conversation.
          </p>

          <figure>
            <div className="en-image">
              <Image
                src="/images/consultancy-plan-review.webp"
                alt="Illustrative architectural plan review"
                fill
                sizes="(max-width: 900px) 100vw, 45vw"
              />
            </div>

            <figcaption>
              Illustrative environmental plan review
            </figcaption>
          </figure>

          <div className="en-contact">

            <p className="en-eyebrow">Prefer to email us directly?</p>

            <a href="mailto:hello@humandesignspaces.com">
              hello@humandesignspaces.com
            </a>

            <p>
              Melbourne, Australia<br />
              Available for international consultancy
            </p>

          </div>

        </div>

        <section className="en-form-panel">

          <h2>Tell us about your project.</h2>

          <p>
            A few details will help us understand how we can support you.
          </p>

          <EnquiryForm />

        </section>

      </section>

      <footer className="en-footer">
        <Link href="/">Human Design Spaces</Link>
        <span>Human-Centred Design & Allied Health Consultancy</span>
      </footer>

      <style>{`
        .en-page {
          --forest: #304a3c;
          --sage: #dce5d6;
          --paper: #f7f6f0;
          --muted: #536457;
          --line: #cbd4c6;
          background: var(--paper);
          color: var(--forest);
          font-family: Arial, Helvetica, sans-serif;
          line-height: 1.65;
          min-height: 100vh;
        }

        .en-page * {
          box-sizing: border-box;
        }

        .en-page h1,
        .en-page h2 {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 400;
          letter-spacing: -0.035em;
          line-height: 1.15;
          margin: 0;
        }

        .en-page h1 {
          font-size: clamp(2.8rem, 4.8vw, 4.8rem);
        }

        .en-page h2 {
          font-size: clamp(1.9rem, 3vw, 2.7rem);
        }

        .en-page p {
          color: var(--muted);
          margin: 16px 0;
        }

        .en-page a {
          color: inherit;
          text-decoration: none;
        }

        .en-page a:focus-visible,
        .en-page input:focus-visible,
        .en-page select:focus-visible,
        .en-page textarea:focus-visible,
        .en-page button:focus-visible {
          outline: 3px solid #697d65;
          outline-offset: 3px;
        }

        .en-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 24px;
          padding: 24px 4%;
          border-bottom: 1px solid var(--line);
        }

        .en-brand {
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        .en-brand span {
          font-family: Georgia, serif;
          font-size: 1.55rem;
        }

        .en-brand small {
          color: var(--muted);
          font-size: 0.65rem;
        }

        .en-header nav {
          display: flex;
          flex-wrap: wrap;
          gap: 18px;
          font-size: 0.82rem;
        }

        .en-header nav a:hover,
        .en-header nav a[aria-current="page"] {
          text-decoration: underline;
          text-underline-offset: 6px;
        }

        .en-layout {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 6%;
          align-items: start;
          padding: 60px 6%;
          max-width: 1600px;
          margin: auto;
        }

        .en-page .en-eyebrow {
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          margin: 0 0 18px;
        }

        .en-page .en-intro {
          font-size: 1.15rem;
        }

        .en-introduction figure {
          margin: 30px 0;
        }

        .en-image {
          position: relative;
          aspect-ratio: 1.55;
          background: #ede9df;
        }

        .en-image img {
          object-fit: contain;
        }

        .en-introduction figcaption {
          color: var(--muted);
          font-size: 0.75rem;
          padding-top: 9px;
        }

        .en-contact {
          border-top: 1px solid var(--line);
          padding-top: 25px;
        }

        .en-contact a {
          font-size: 1rem;
          overflow-wrap: anywhere;
          border-bottom: 1px solid var(--forest);
        }

        .en-contact p {
          font-size: 0.9rem;
        }

        .en-form-panel {
          background: #edf1e9;
          padding: clamp(24px, 4vw, 45px);
        }

        .en-form {
          display: grid;
          gap: 20px;
          margin-top: 28px;
        }

        .en-field-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }

        .en-field {
          display: grid;
          gap: 7px;
        }

        .en-field label {
          font-size: 0.85rem;
          font-weight: 600;
        }

        .en-field input,
        .en-field select,
        .en-field textarea {
          width: 100%;
          border: 1px solid #b7c3b3;
          border-radius: 2px;
          padding: 12px;
          background: #fff;
          color: var(--forest);
          font: inherit;
          font-size: 1rem;
        }

        .en-field textarea {
          min-height: 145px;
          resize: vertical;
        }

        .en-page .en-note {
          font-size: 0.78rem;
          margin: 0;
        }

        .en-submit {
          background: var(--forest);
          border: 0;
          border-radius: 2px;
          color: white;
          padding: 15px 22px;
          font-size: 0.95rem;
          cursor: pointer;
        }

        .en-submit:hover {
          background: #41604e;
        }

        .en-submit:disabled {
          opacity: 0.65;
          cursor: wait;
        }

        .en-status {
          padding: 14px;
          border: 1px solid #b7c3b3;
          font-size: 0.85rem;
        }

        .en-status-error {
          background: #f6e9e5;
          color: #783d32;
        }

        .en-status-success {
          background: #dce5d6;
          color: var(--forest);
        }

        .en-hidden {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip-path: inset(50%);
        }

        .en-footer {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          padding: 22px 6%;
          border-top: 1px solid var(--line);
          font-size: 0.76rem;
        }

        @media (max-width: 1100px) {
          .en-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media (max-width: 900px) {
          .en-layout {
            grid-template-columns: 1fr;
            gap: 35px;
            padding-top: 35px;
          }
        }

        @media (max-width: 550px) {
          .en-field-row {
            grid-template-columns: 1fr;
          }

          .en-header nav {
            gap: 12px 16px;
          }
        }
      `}</style>

    </main>
  );
}
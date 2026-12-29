import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Notice | Human Design Spaces",
  description:
    "Information about privacy, website enquiries and locally saved environmental assessments at Human Design Spaces.",
};

export default function PrivacyPage() {
  return (
    <main className="privacy-page">

      <div className="privacy-content">

        <h1>Privacy Notice</h1>

        <p className="privacy-date">
          Last updated: 30 December 2026
        </p>

        <p className="privacy-intro">
          We recognise the importance of respecting personal
          information and confidential project details.
        </p>

        <section>
          <h2>Who we are</h2>

          <p>
            Human Design Spaces is operated through the existing
            Play Move Improve business, led by Robyn Papworth
            (ABN 17 415 190 263).
          </p>

          <p>
            This notice relates to information collected through
            humandesignspaces.com and associated project enquiries.
          </p>
        </section>

        <section>
          <h2>Information we collect</h2>

          <p>
            When you submit a project enquiry, we collect the
            contact details and project information you choose
            to provide. This may include your name, email address,
            organisation, project location, design stage and
            details of the assistance you are seeking.
          </p>

          <p>
            Our website infrastructure may also process technical
            information, including IP addresses and request data,
            for website operation, security and troubleshooting.
          </p>
        </section>

        <section>
          <h2>How we use your information</h2>

          <p>
            Enquiry information is used to respond to your request,
            understand your project requirements, prepare proposals
            and communicate about potential or agreed services.
          </p>

          <p>
            If you do not provide sufficient contact or project
            information, we may be unable to respond fully to
            your enquiry.
          </p>

          <p>
            Submitting a project enquiry does not automatically
            subscribe you to a marketing mailing list.
          </p>
        </section>

        <section>
          <h2>Website and email service providers</h2>

          <p>
            We use Vercel for website hosting, Resend for enquiry
            email delivery and Microsoft 365 for business email.
            Project enquiries may be forwarded to the existing
            Play Move Improve business mailbox for administration
            and correspondence.
          </p>

          <p>
            These services may process or store information outside
            Australia. Our Resend sending service is configured
            in Japan, and other processing locations may depend
            on the arrangements of our service providers.
          </p>

          <p>
            Where specialist collaboration is appropriate, relevant
            project information may be shared with collaborators
            for agreed project purposes, subject to appropriate
            considerations of confidentiality and permission.
          </p>
        </section>

        <section>
          <h2>Environmental assessment tools</h2>

          <p>
            The Developmental Environment Explorer saves assessment
            progress, ratings, observations and optional service
            information within your browser using local storage.
            The current version does not submit your assessment
            responses to Human Design Spaces.
          </p>

          <p>
            Saved information may remain available on the same
            device and browser profile until you reset the assessment
            or clear the website's stored data. Please consider this
            when using a shared device.
          </p>

          <p>
            Exported assessment backups and printed reports may
            contain information you have entered. You are responsible
            for storing and sharing these copies appropriately.
          </p>

          <p>
            Please do not enter identifiable information about
            children, patients or residents, personal health
            information, or confidential project details.
          </p>
        </section>

        <section>
          <h2>Confidential and sensitive information</h2>

          <p>
            Our website enquiry form is not intended for the
            collection of patient records, medical histories,
            identifiable clinical information or confidential
            third-party documentation.
          </p>

          <p>
            If your project involves sensitive information,
            please contact us first so that appropriate information
            sharing arrangements can be established.
          </p>
        </section>

        <section>
          <h2>Information security and retention</h2>

          <p>
            We aim to limit access to information to those who
            require it for legitimate business and project purposes.
            We take reasonable steps to protect information
            from unauthorised access, loss and misuse.
          </p>

          <p>
            Information is retained as reasonably necessary for
            responding to enquiries, administering projects and
            meeting applicable legal and business obligations.
            When no longer required, information should be
            securely deleted or de-identified, subject to
            applicable record-keeping requirements.
          </p>
        </section>

        <section>
          <h2>Access, correction and privacy concerns</h2>

          <p>
            You can contact us to request access to personal
            information we hold about you, request corrections
            or raise a concern about how information has been handled.
          </p>

          <p>
            We will consider privacy requests and complaints,
            and communicate with you about the outcome.
          </p>

          <p>
            If a privacy concern cannot be resolved with us,
            you may seek further information from the
            Office of the Australian Information Commissioner,
            where applicable.
          </p>

          <a
            href="https://www.oaic.gov.au/privacy/privacy-complaints"
            target="_blank"
            rel="noopener noreferrer"
          >
            Office of the Australian Information Commissioner
          </a>
        </section>

        <section>
          <h2>Contact</h2>

          <p>
            Robyn Papworth<br />
            Human Design Spaces / Play Move Improve<br />
            ABN 17 415 190 263<br />
            Melbourne, Victoria, Australia
          </p>

          <a href="mailto:hello@humandesignspaces.com">
            hello@humandesignspaces.com
          </a>
        </section>

        <Link href="/enquiries" className="privacy-back">
          Return to Project Enquiries
        </Link>

      </div>

      <style>{`
        .privacy-page {
          background: #f7f6f0;
          color: #304a3c;
          font-family: Arial, Helvetica, sans-serif;
          line-height: 1.75;
          padding: 60px 6% 80px;
        }

        .privacy-content {
          max-width: 850px;
          margin: 0 auto;
        }

        .privacy-page h1,
        .privacy-page h2 {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 400;
          line-height: 1.2;
          letter-spacing: -0.03em;
        }

        .privacy-page h1 {
          font-size: clamp(2.8rem, 5vw, 4.5rem);
          margin: 0 0 15px;
        }

        .privacy-page h2 {
          font-size: 1.65rem;
          margin: 0 0 14px;
        }

        .privacy-page p {
          color: #536457;
          font-size: 1rem;
          margin: 12px 0;
        }

        .privacy-page .privacy-date {
          font-size: 0.8rem;
        }

        .privacy-page .privacy-intro {
          font-size: 1.15rem;
          margin: 30px 0;
        }

        .privacy-page section {
          margin: 35px 0;
          padding-top: 25px;
          border-top: 1px solid #cbd4c6;
        }

        .privacy-page a {
          color: #304a3c;
          text-decoration: underline;
          text-underline-offset: 4px;
          overflow-wrap: anywhere;
        }

        .privacy-page a:focus-visible {
          outline: 3px solid #697d65;
          outline-offset: 4px;
        }

        .privacy-page .privacy-back {
          display: inline-block;
          padding: 14px 22px;
          margin-top: 15px;
          background: #304a3c;
          color: #ffffff;
          text-decoration: none;
          font-size: 0.85rem;
        }
      `}</style>

    </main>
  );
}
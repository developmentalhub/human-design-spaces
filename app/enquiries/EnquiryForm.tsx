"use client";

import { useState, type FormEvent } from "react";

export default function EnquiryForm() {
  const [pending, setPending] = useState(false);

  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (pending) return;

    const form = event.currentTarget;

    const values = Object.fromEntries(new FormData(form));

    setPending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Your enquiry could not be submitted."
        );
      }

      setStatus({
        type: "success",
        message: "Thank you for your enquiry. We look forward to connecting with you.",
      });

      form.reset();

    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Your enquiry could not be submitted. Please try again.",
      });

    } finally {
      setPending(false);
    }
  }

  return (
    <form className="en-form" onSubmit={handleSubmit}>

      <div className="en-field-row">

        <div className="en-field">
          <label htmlFor="name">Your name *</label>

          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            maxLength={120}
          />
        </div>

        <div className="en-field">
          <label htmlFor="email">Email address *</label>

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </div>

      </div>

      <div className="en-field-row">

        <div className="en-field">
          <label htmlFor="organisation">Organisation</label>

          <input
            id="organisation"
            name="organisation"
            autoComplete="organization"
            maxLength={160}
          />
        </div>

        <div className="en-field">
          <label htmlFor="location">Project location</label>

          <input
            id="location"
            name="location"
            placeholder="City or country"
            maxLength={160}
          />
        </div>

      </div>

      <div className="en-field">

        <label htmlFor="sector">Project sector *</label>

        <select id="sector" name="sector" required defaultValue="">
          <option value="" disabled>Select project sector</option>
          <option>Hospitality & Tourism</option>
          <option>Healthcare & Rehabilitation</option>
          <option>Aged Care & Retirement Living</option>
          <option>Early Childhood & Education</option>
          <option>Accessible Housing</option>
          <option>Commercial Interiors</option>
          <option>Other / Multidisciplinary</option>
        </select>

      </div>

      <div className="en-field-row">

        <div className="en-field">
          <label htmlFor="stage">Project stage</label>

          <select id="stage" name="stage" defaultValue="">
            <option value="">Select if known</option>
            <option>Early concept / feasibility</option>
            <option>Design development</option>
            <option>Existing environment review</option>
            <option>Refurbishment / renovation</option>
            <option>Not sure yet</option>
          </select>
        </div>

        <div className="en-field">
          <label htmlFor="support">Support required</label>

          <select id="support" name="support" defaultValue="">
            <option value="">Select if known</option>
            <option>Environmental design review</option>
            <option>Collaborative consultancy</option>
            <option>Architectural visualisation</option>
            <option>Consultancy and visualisation</option>
            <option>Let's explore the possibilities</option>
          </select>
        </div>

      </div>

      <div className="en-field">

        <label htmlFor="message">
          How can we help with your project? *
        </label>

        <textarea
          id="message"
          name="message"
          required
          maxLength={5000}
          placeholder="Tell us a little about your project, your design challenge or the perspective you are seeking."
        />

      </div>

      <div className="en-hidden" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <p className="en-note">
        Please avoid including confidential client information or
        personal clinical records. We can arrange a suitable way
        to share project documentation later.
      </p>

      <p className="en-note">
        We collect your enquiry details to respond and explore potential
        project collaboration. Information is processed through our
        website hosting and email providers, which may operate overseas.
        Read our <a href="/privacy" style={{ textDecoration: "underline" }}>
          Privacy Notice
        </a> for more information.
      </p>

      <button
        className="en-submit"
        type="submit"
        disabled={pending}
      >
        {pending ? "Sending enquiry..." : "Send Project Enquiry"}
      </button>

      {status && (
        <div
          className={`en-status en-status-${status.type}`}
          role={status.type === "error" ? "alert" : "status"}
        >
          {status.message}
        </div>
      )}

    </form>
  );
}
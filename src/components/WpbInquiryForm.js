"use client";

import { useState } from "react";

// Inquiry form for the co-broker building pages. Posts to /api/contact and
// includes the building name so the email subject shows which page it came from.
export default function WpbInquiryForm({ propertyTitle, buttonLabel = "Inquire Privately" }) {
  const [status, setStatus] = useState({ state: "idle", message: "" });

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus({ state: "sending", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          message: data.get("message"),
          propertyTitle,
        }),
      });
      const json = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(json.error || "Something went wrong. Please try again.");
      }

      form.reset();
      setStatus({ state: "sent", message: "Thank you. Bachir will be in touch shortly." });
    } catch (error) {
      setStatus({ state: "error", message: error.message });
    }
  }

  return (
    <form className="wpb-form" onSubmit={handleSubmit}>
      <div className="wpb-form-row">
        <label className="wpb-field">
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label className="wpb-field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <label className="wpb-field">
        <span>Phone</span>
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label className="wpb-field">
        <span>Message</span>
        <textarea name="message" rows={4} required placeholder={`I would like to learn more about ${propertyTitle}.`} />
      </label>

      <button type="submit" className="wpb-submit" disabled={status.state === "sending"}>
        {status.state === "sending" ? "Sending..." : buttonLabel}
      </button>

      {status.message && (
        <p className={`wpb-form-status wpb-form-status--${status.state}`} role="status">
          {status.message}
        </p>
      )}
    </form>
  );
}

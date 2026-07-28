"use client";

import { useState, FormEvent } from "react";

const BUDGET_OPTIONS = [
  { value: "", label: "Select a range" },
  { value: "<1k", label: "Under $1,000" },
  { value: "1k-5k", label: "$1,000 – $5,000" },
  { value: "5k-20k", label: "$5,000 – $20,000" },
  { value: "20k+", label: "$20,000+" },
];

type Errors = Partial<Record<"name" | "email" | "budget" | "message", string>>;

function validate(values: { name: string; email: string; budget: string; message: string }): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your full name (2+ characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email address.";
  if (!values.budget) errors.budget = "Choose a budget range.";
  if (values.message.trim().length < 10) errors.message = "Tell us a bit more (10+ characters).";
  return errors;
}

export default function LeadForm() {
  const [values, setValues] = useState({ name: "", email: "", budget: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const clientErrors = validate(values);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    // For now, just pretend it worked — we'll wire this up to a real
    // database API route in the next stage.
    console.log("Form values:", values);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div>
        <h2>Got it — thank you.</h2>
        <p>We&apos;ll be in touch shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="name">Name</label>
        <br />
        <input
          id="name"
          type="text"
          value={values.name}
          onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
        />
        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <br />
        <input
          id="email"
          type="email"
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="budget">Budget range</label>
        <br />
        <select
          id="budget"
          value={values.budget}
          onChange={(e) => setValues((v) => ({ ...v, budget: e.target.value }))}
        >
          {BUDGET_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {errors.budget && <p style={{ color: "red" }}>{errors.budget}</p>}
      </div>

      <div>
        <label htmlFor="message">Message</label>
        <br />
        <textarea
          id="message"
          value={values.message}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
        />
        {errors.message && <p style={{ color: "red" }}>{errors.message}</p>}
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}
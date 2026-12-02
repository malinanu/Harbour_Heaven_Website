"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight, RotateCcw } from "lucide-react";
import { HARBOUR_DATA } from "@/data/harbourData";

interface QuoteFormProps {
  initialCategory?: string;
  initialSku?: string;
}

interface FormErrors {
  name?: string;
  company?: string;
  email?: string;
  message?: string;
}

export function QuoteForm({ initialCategory = "managed-inventory", initialSku = "" }: QuoteFormProps) {
  const isValidCategory =
    initialCategory === "managed-inventory" ||
    HARBOUR_DATA.categories.some((c) => c.slug === initialCategory);
  const resolvedInitialCategory = isValidCategory ? initialCategory : "managed-inventory";

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState(resolvedInitialCategory);
  const [message, setMessage] = useState(
    initialSku ? `Requesting B2B quote & availability for SKU: ${initialSku}` : ""
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!name.trim()) next.name = "Please enter your full name.";
    if (!company.trim()) next.company = "Please enter your organisation or business name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid work email address.";
    }
    if (!message.trim() || message.trim().length < 8) {
      next.message = "Please provide brief details about your supply or quote request.";
    }
    return next;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted(true);
  }

  function handleReset() {
    setName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setCategory("managed-inventory");
    setMessage("");
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center"
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[#061A36]">
          Quote Request Received
        </h3>
        <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
          Thank you, <span className="font-semibold text-[#061A36]">{name}</span>. Your
          enquiry for <span className="font-semibold text-[#061A36]">{company}</span> has
          been logged with our Derrimut VIC team. We&rsquo;ll respond to{" "}
          <span className="font-mono-tech text-[#0284C7]">{email}</span> shortly.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#061A36] hover:bg-slate-50 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Send Another Enquiry</span>
        </button>
      </div>
    );
  }

  const inputBase =
    "w-full rounded-xl border bg-slate-50/70 px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]/25";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-name"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="quote-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Alistair Vance"
            aria-invalid={Boolean(errors.name)}
            className={`${inputBase} ${
              errors.name ? "border-red-400" : "border-slate-200 focus:border-[#0284C7]"
            }`}
          />
          {errors.name && (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-company"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
          >
            Organisation / Business *
          </label>
          <input
            id="quote-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. Bayside Medical Group"
            aria-invalid={Boolean(errors.company)}
            className={`${inputBase} ${
              errors.company ? "border-red-400" : "border-slate-200 focus:border-[#0284C7]"
            }`}
          />
          {errors.company && (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {errors.company}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-email"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
          >
            Work Email *
          </label>
          <input
            id="quote-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="procurement@company.com.au"
            aria-invalid={Boolean(errors.email)}
            className={`${inputBase} ${
              errors.email ? "border-red-400" : "border-slate-200 focus:border-[#0284C7]"
            }`}
          />
          {errors.email && (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
          >
            Phone (Optional)
          </label>
          <input
            id="quote-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+61 4XX XXX XXX"
            className={`${inputBase} border-slate-200 focus:border-[#0284C7]`}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="quote-category"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
        >
          Primary Supply Category
        </label>
        <select
          id="quote-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={`${inputBase} border-slate-200 focus:border-[#0284C7]`}
        >
          <option value="managed-inventory">Managed Inventory Partnership</option>
          {HARBOUR_DATA.categories.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="quote-message"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
        >
          Enquiry &amp; Volume Details *
        </label>
        <textarea
          id="quote-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your estimated monthly volume, delivery postcode, or specific SKUs..."
          aria-invalid={Boolean(errors.message)}
          className={`${inputBase} resize-y ${
            errors.message ? "border-red-400" : "border-slate-200 focus:border-[#0284C7]"
          }`}
        />
        {errors.message && (
          <p role="alert" className="mt-1 text-xs text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0284C7] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0284C7]/25 transition-all hover:bg-[#0369A1] hover:-translate-y-0.5 cursor-pointer"
      >
        <span>Submit Business Quote Request</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}

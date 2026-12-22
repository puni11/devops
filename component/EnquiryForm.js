"use client";

import { useId, useState } from "react";
import Link from "next/link";

const initial = { name: "", mobile: "", email: "", qualification: "", currentStatus: "", mode: "", start: "", consent: false };
const dropdowns = [
  { name: "qualification", label: "Qualification", options: ["B.Tech / B.E.", "BCA", "MCA", "M.Tech", "Other"] },
  { name: "currentStatus", label: "Current status", options: ["Final-Year Student", "Recent Graduate", "Fresher", "Working Professional"] },
  { name: "mode", label: "Training mode", options: ["Online", "Classroom – Jaipur", "Need Guidance"] },
  { name: "start", label: "Start date", options: ["Immediately", "Within 1 Month", "Within 3 Months", "Just Exploring"] },
];
const steps = ["Send your enquiry", "Talk to a counsellor", "Choose your training"];

function validate(v) {
  const e = {};
  if (!/^[\p{L}\p{M}][\p{L}\p{M} .'-]{1,49}$/u.test(v.name.trim())) e.name = "Enter your name (2–50 letters).";
  if (!/^[6-9]\d{9}$/.test(v.mobile)) e.mobile = "Enter a 10-digit mobile number starting with 6–9.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Enter a valid email, like name@example.com.";
  for (const d of dropdowns) if (!v[d.name]) e[d.name] = "Select an option.";
  if (!v.consent) e.consent = "Accept the privacy policy to continue.";
  return e;
}

// Set NEXT_PUBLIC_LEAD_API_URL if the API runs on a different domain.
const API_URL = "https://sales.grras.com/api/contact";
const COURSE = "DevOps"; // must match the course name your lead assignment expects

async function submitEnquiry(data) {
  const query = new URLSearchParams(window.location.search);
  const param = (key) => query.get(key) || "";

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: data.name,
      email: data.email,
      phone: data.mobile,
      profile: data.currentStatus,
      consent: data.consent,
      course: COURSE,
      qualification: data.qualification,
      mode: data.mode,
      start: data.start,
      source: param("utm_source"),
      medium: param("utm_medium"),
      campaign: param("utm_campaign"),
      term: param("utm_term"),
      content: param("utm_content"),
      gclid: param("gclid"),
      fbclid: param("fbclid"),
      landing_page: window.location.href,
      page_path: window.location.pathname,
      referrer: document.referrer,
    }),
  });

  const result = await res.json().catch(() => null);
  if (!res.ok || !result?.success) throw new Error(result?.error || "Request failed");
}

function ErrorText({ id, children }) {
  return children ? <p id={`${id}-error`} className="mt-1 text-[11px] leading-4 text-red-400">{children}</p> : null;
}

function Field({ id, label, error, children }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1 block truncate text-xs font-medium text-white/70">{label}</label>
      {children}
      <ErrorText id={id}>{error}</ErrorText>
    </div>
  );
}

export default function EnquiryForm() {
  const uid = useId();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | processing | success | error
  const busy = status === "processing";

  function handleChange(e) {
    const { name, type, checked } = e.target;
    let value = type === "checkbox" ? checked : e.target.value;
    if (name === "mobile") {
      value = value.replace(/\D/g, "");
      if (value.length > 10) value = value.replace(/^(91|0)/, "");
      value = value.slice(0, 10);
    }
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (busy) return;
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      e.currentTarget.querySelector(`[name="${first}"]`).focus();
      return;
    }
    setStatus("processing");
    try {
      await submitEnquiry({ ...values, name: values.name.trim(), email: values.email.trim() });
      setStatus("success");
      setValues(initial);
    } catch {
      setStatus("error");
    }
  }

  const box = (name) =>
    `rounded-xl border bg-white/[0.06] transition focus-within:bg-white/10 focus-within:ring-2 focus-within:ring-purple-400 ${errors[name] ? "border-red-400" : "border-white/15"}`;

  const input = "w-full min-w-0 text-ellipsis h-11 rounded-xl bg-transparent px-2.5 text-base text-white outline-none placeholder:text-white/40 disabled:opacity-60 sm:text-sm";

  const props = (name) => ({
    id: `${uid}${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    disabled: busy,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${uid}${name}-error` : undefined,
    className: input,
  });

  return (
    <div className="grid w-full scroll-mt-6 overflow-hidden rounded-3xl bg-black text-left text-white shadow-2xl [color-scheme:dark] md:grid-cols-[5fr_6fr]">
      <aside className="m-3 hidden flex-col justify-between rounded-2xl bg-[radial-gradient(130%_80%_at_0%_0%,#dcb0f0_0%,#8b3fd1_30%,#3d1278_60%,#12051f_100%)] p-7 md:flex">
        <p className="text-sm font-semibold">Grras Solutions</p>
        <div>
          <p className="text-3xl font-semibold leading-tight tracking-tight">Your DevOps journey starts here.</p>
          <ol className="mt-6 space-y-2">
            {steps.map((step, i) => (
              <li key={step} className={`flex items-center gap-3 rounded-xl p-3 text-sm ${i === 0 ? "bg-white font-semibold text-black" : "bg-white/10 text-white/80"}`}>
                <span aria-hidden="true" className="text-xs opacity-60">0{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </aside>

      <div className="flex flex-col justify-center">
      {status === "success" ? (
        <div role="status" className="px-8 py-16 text-center">
          <div aria-hidden="true" className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700">✓</div>
          <h2 className="text-2xl font-bold">Enquiry sent</h2>
          <p className="mt-2 text-sm text-white/70">Thank you. Our training counsellor will contact you soon.</p>
          <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold underline">
            Send another enquiry
          </button>
        </div>
      ) : (
        <>
          <header className="px-4 pt-9 sm:px-8">
            <h2 className="text-xl font-bold leading-tight tracking-tight sm:text-2xl">Get Complete DevOps Course Details</h2>
            <p className="mt-1.5 text-xs text-white/60 sm:text-sm">Fill in the form and our training counsellor will contact you.</p>
          </header>

          <form noValidate onSubmit={handleSubmit} className="grid grid-cols-2 items-start gap-x-2.5 gap-y-3 px-4 py-5 sm:gap-x-3 sm:px-8 sm:py-6">
            <Field id={`${uid}name`} label="Full name" error={errors.name}>
              <div className={box("name")}>
                <input {...props("name")} type="text" autoComplete="name" maxLength={50} placeholder="Your name" />
              </div>
            </Field>

            <Field id={`${uid}mobile`} label="Mobile number" error={errors.mobile}>
              <div className={`flex items-center ${box("mobile")}`}>
                <span aria-hidden="true" className="hidden border-r border-white/15 px-3 text-sm sm:block font-semibold text-white/60">+91</span>
                <input {...props("mobile")} type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10 digits" />
              </div>
            </Field>

            <div className="col-span-2">
            <Field id={`${uid}email`} label="Email" error={errors.email}>
              <div className={box("email")}>
                <input {...props("email")} type="email" autoComplete="email" placeholder="name@example.com" />
              </div>
            </Field>
            </div>

              {dropdowns.map(({ name, label, options }) => (
                <Field key={name} id={`${uid}${name}`} label={label} error={errors[name]}>
                  <div className={box(name)}>
                    <select {...props(name)}>
                      <option value="" className="bg-neutral-900">Select one</option>
                      {options.map((o) => <option key={o} value={o} className="bg-neutral-900">{o}</option>)}
                    </select>
                  </div>
                </Field>
              ))}

            <div className="col-span-2">
              <label className="flex items-start gap-2.5 text-xs leading-5 text-white/60">
                <input
                  type="checkbox"
                  name="consent"
                  checked={values.consent}
                  onChange={handleChange}
                  disabled={busy}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={errors.consent ? `${uid}consent-error` : undefined}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-purple-500"
                />
                <span>
                  I agree to the{" "}
                  <Link href="/privacy-policy" target="_blank" className="font-semibold text-purple-300 underline">Privacy Policy</Link>
                  {" "}and to being contacted about my enquiry.
                </span>
              </label>
              <ErrorText id={`${uid}consent`}>{errors.consent}</ErrorText>
            </div>

            {status === "error" && (
              <p role="alert" className="col-span-2 rounded-xl bg-red-950 px-4 py-3 text-sm text-red-200">Your enquiry wasn’t sent. Please try again.</p>
            )}

            <button type="submit" disabled={busy} className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-black transition hover:bg-purple-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-wait disabled:opacity-80">
              {busy && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />}
              {busy ? "Sending…" : "GET COURSE DETAILS"}
            </button>
          </form>
        </>
      )}
      </div>
    </div>
  );
}
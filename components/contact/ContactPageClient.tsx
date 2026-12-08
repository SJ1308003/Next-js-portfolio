"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";
import { profile } from "@/lib/data/profile";

const inquiryTopics = [
  "New Product Design",
  "Freelance Design Sprint",
  "Full-time Role",
  "Design System Audit",
  "Just Saying Hi",
];

type FormState = {
  name: string;
  email: string;
  scope: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const scopes = ["UI/UX Design", "Product Design", "Design System", "Web Experience", "Advisory"];

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!form.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Please enter a valid email address.";
  if (!form.subject.trim()) errors.subject = "Please choose a topic.";
  if (!form.message.trim()) errors.message = "Message is required.";
  else if (form.message.trim().length < 20)
    errors.message = "Please add at least 20 characters so I have context.";
  return errors;
}

export default function ContactPageClient() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    scope: "UI/UX Design",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [needsActivation, setNeedsActivation] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [istClock, setIstClock] = useState("");

  useEffect(() => {
    const tick = () => {
      setIstClock(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date())
      );
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(
      `[Portfolio · ${form.scope}] ${form.subject || "Project Inquiry"} — ${form.name}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nScope: ${form.scope}\n\n${form.message}`
    );
    return `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSubmitError(null);
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setNeedsActivation(Boolean(data.needsActivation));
        setSubmitted(true);
      } else {
        setSubmitError(
          data.error ||
            "Could not reach email relay automatically—click below to send directly via your mail client."
        );
      }
    } catch {
      setSubmitError(
        "Network issue sending form—click below to open your email app pre-filled."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-24 md:pt-28 bg-[#0a0a0a] min-h-screen">
      {/* Header */}
      <section className="pt-8 pb-16 border-b border-[#1a1a1a]">
        <div className="container-editorial">
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[#c8ff00] font-mono text-xs tracking-widest uppercase mb-4"
          >
            Get in Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.19, 1, 0.22, 1] }}
            className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#f0ede8] leading-[0.95] tracking-tight mb-6"
          >
            Let&apos;s Create{" "}
            <span className="text-gradient-lime">
              Together.
            </span>
          </motion.h1>

          <div className="inline-flex items-center gap-3 bg-[#0d0d0d] border border-[#1a1a1a] rounded-full px-5 py-2.5">
            <span className="w-2 h-2 rounded-full bg-[#c8ff00] animate-pulse" />
            <span className="text-xs font-mono text-[#888]">
              {profile.availabilityLabel}
            </span>
          </div>
        </div>
      </section>

      {/* Main 12-Col Grid */}
      <section className="py-16 md:py-24">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sidebar */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-2xl p-6 space-y-4">
              <p className="text-[11px] font-mono text-[#555] uppercase tracking-widest">
                Direct Email
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="font-display font-bold text-base sm:text-lg text-[#f0ede8] hover:text-[#c8ff00] transition-colors break-all"
                >
                  {profile.email}
                </a>
                <Magnetic strength={0.18}>
                  <button
                    type="button"
                    onClick={copyEmail}
                    data-cursor-label="COPY"
                    className="text-xs font-mono px-3.5 py-1.5 rounded-full border border-[#222] text-[#888] hover:border-[#c8ff00] hover:text-[#c8ff00] transition-colors"
                  >
                    {copied ? "Copied ✓" : "Copy Email"}
                  </button>
                </Magnetic>
              </div>
            </div>

            <div className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-2xl p-6">
              <p className="text-[11px] font-mono text-[#555] uppercase tracking-widest mb-4">
                Social Channels
              </p>
              <div className="divide-y divide-[#1a1a1a]">
                {profile.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="group flex items-center justify-between py-3.5 first:pt-0 last:pb-0"
                  >
                    <span className="font-display font-semibold text-[#f0ede8] group-hover:text-[#c8ff00] transition-colors">
                      {s.label}
                    </span>
                    <span className="text-xs font-mono text-[#555] group-hover:text-[#c8ff00] transition-colors">
                      {s.hint} ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-2xl p-6 space-y-3.5">
              {[
                { label: "Location", value: profile.location },
                { label: "Phone", value: profile.phone },
                { label: "Local Time", value: istClock ? `${istClock} IST` : "IST (UTC+5:30)" },
                { label: "Response Window", value: "Within 24 hours" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between text-sm">
                  <span className="text-xs font-mono text-[#555]">{item.label}</span>
                  <span className="font-body text-[#f0ede8]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-2xl p-10 md:p-14 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#c8ff00] flex items-center justify-center mb-6 mx-auto">
                  <span className="text-[#0a0a0a] text-2xl font-bold">✓</span>
                </div>
                <h2 className="font-display font-bold text-3xl text-[#f0ede8] mb-3">
                  Inquiry Sent!
                </h2>
                <p className="text-[#888] font-body max-w-md mx-auto mb-6">
                  Thanks for reaching out, {form.name}. Your inquiry regarding{" "}
                  <span className="text-[#c8ff00]">{form.scope}</span> has been forwarded to{" "}
                  <span className="text-[#f0ede8]">{profile.email}</span>.
                </p>
                {needsActivation && (
                  <p className="text-xs font-mono text-[#888] bg-[#111] border border-[#222] rounded-xl p-3 max-w-md mx-auto mb-6">
                    First-time relay notice: Check {profile.email} once to confirm FormSubmit activation.
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setNeedsActivation(false);
                    setForm({
                      name: "",
                      email: "",
                      scope: "UI/UX Design",
                      subject: "",
                      message: "",
                    });
                  }}
                  className="text-xs font-mono text-[#c8ff00] hover:underline"
                >
                  Send another note →
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-2xl p-6 md:p-10 space-y-6"
              >
                {/* Interactive Scope Pills */}
                <div>
                  <p className="text-xs font-mono text-[#555] uppercase tracking-widest mb-3">
                    Area of Collaboration
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {scopes.map((sc) => (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, scope: sc }))}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-mono border transition-colors ${
                          form.scope === sc
                            ? "bg-[#c8ff00] text-[#0a0a0a] border-[#c8ff00] font-medium"
                            : "bg-[#111] text-[#888] border-[#222] hover:border-[#333] hover:text-[#f0ede8]"
                        }`}
                      >
                        {sc}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FormField
                    label="Your Name"
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Alex Rivera"
                    value={form.name}
                    onChange={handleChange}
                    error={errors.name}
                  />
                  <FormField
                    label="Email Address"
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="alex@company.com"
                    value={form.email}
                    onChange={handleChange}
                    error={errors.email}
                  />
                </div>

                <TopicDropdown
                  value={form.subject}
                  error={errors.subject}
                  onChange={(topic) => {
                    setForm((prev) => ({ ...prev, subject: topic }));
                    setSubmitError(null);
                    if (errors.subject) {
                      setErrors((prev) => ({ ...prev, subject: undefined }));
                    }
                  }}
                />

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono text-[#555] uppercase tracking-widest mb-2"
                  >
                    Project Brief or Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Share your goals, timeline, or idea…"
                    className={`w-full bg-[#111] border rounded-xl px-4 py-3.5 text-sm font-body text-[#f0ede8] placeholder-[#555] outline-none transition-colors focus:border-[#c8ff00] resize-none ${
                      errors.message ? "border-red-500/60" : "border-[#222]"
                    }`}
                  />
                  <div className="flex items-center justify-between mt-1.5">
                    {errors.message ? (
                      <p className="text-xs text-red-400 font-mono">{errors.message}</p>
                    ) : (
                      <span />
                    )}
                    <p className="text-xs text-[#555] font-mono">{form.message.length} chars</p>
                  </div>
                </div>

                {submitError && (
                  <div className="rounded-xl border border-[#333] bg-[#111] p-4 space-y-2 text-xs font-mono">
                    <p className="text-red-400">{submitError}</p>
                    <a
                      href={buildMailtoHref()}
                      className="inline-block text-[#c8ff00] hover:underline"
                    >
                      Open pre-filled email to {profile.email} →
                    </a>
                  </div>
                )}

                <Magnetic strength={0.14} className="w-full">
                  <button
                    id="contact-submit"
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-3 bg-[#c8ff00] text-[#0a0a0a] font-display font-bold py-4 rounded-xl text-sm tracking-wide hover:bg-[#f0ede8] transition-colors disabled:opacity-60"
                  >
                    {submitting ? "Sending…" : "Send Message →"}
                  </button>
                </Magnetic>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function TopicDropdown({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (topic: string) => void;
  error?: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative z-20">
      <label
        id="contact-subject-label"
        className="block text-xs font-mono text-[#555] uppercase tracking-widest mb-2"
      >
        Inquiry Type
      </label>

      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby="contact-subject-label"
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between gap-3 bg-[#111] border rounded-xl px-4 py-3.5 text-sm font-body text-left outline-none transition-colors ${
          open
            ? "border-[#c8ff00]"
            : error
            ? "border-red-500/60"
            : "border-[#222] hover:border-[#333]"
        }`}
      >
        <span className={value ? "text-[#f0ede8]" : "text-[#555]"}>
          {value || "Select a topic…"}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#888] flex-shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-[#c8ff00]" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="mt-2 w-full rounded-xl bg-[#111] border border-[#222] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] space-y-0.5"
          >
            {inquiryTopics.map((topic) => {
              const selected = value === topic;
              return (
                <li key={topic} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(topic);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-body text-left transition-colors ${
                      selected
                        ? "bg-[#c8ff00]/15 text-[#c8ff00] font-medium"
                        : "text-[#888] hover:bg-[#1a1a1a] hover:text-[#f0ede8]"
                    }`}
                  >
                    <span>{topic}</span>
                    {selected && <Check className="w-4 h-4 text-[#c8ff00]" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>

      {error && <p className="mt-1.5 text-xs text-red-400 font-mono">{error}</p>}
    </div>
  );
}

function FormField({
  label,
  id,
  name,
  type,
  placeholder,
  value,
  onChange,
  error,
}: {
  label: string;
  id: string;
  name: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-mono text-[#555] uppercase tracking-widest mb-2"
      >
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete="off"
        className={`w-full bg-[#111] border rounded-xl px-4 py-3.5 text-sm font-body text-[#f0ede8] placeholder-[#555] outline-none transition-colors focus:border-[#c8ff00] ${
          error ? "border-red-500/60" : "border-[#222]"
        }`}
      />
      {error && <p className="mt-1.5 text-xs text-red-400 font-mono">{error}</p>}
    </div>
  );
}

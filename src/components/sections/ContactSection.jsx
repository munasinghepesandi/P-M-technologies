import { useState } from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import { SOCIAL_LINKS } from "../../config/socialLinks";
import { sendContactForm } from "./contactService";

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
  </svg>
);
const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
  </svg>
);
const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
  </svg>
);
const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
  </svg>
);
const SendIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
  </svg>
);

const inputClass =
  "w-full rounded-xl border border-white/[0.1] bg-slate-950/55 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-cyan-400/50 focus:bg-slate-900/75 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 disabled:opacity-50";

export const ContactSection = () => {
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType]       = useState("idle");
  const [isSubmitting, setIsSubmitting]   = useState(false);
  const [copiedEmail, setCopiedEmail]     = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const form     = event.currentTarget;
    const formData = new FormData(form);
    const payload  = {
      name:    String(formData.get("name")    || "").trim(),
      email:   String(formData.get("email")   || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    setIsSubmitting(true);
    setStatusType("loading");
    setStatusMessage("Sending your message…");

    try {
      const responseText = await sendContactForm(payload);

      if (responseText.trim().toLowerCase() === "success") {
        form.reset();
        setStatusType("success");
        setStatusMessage("Message sent! I'll get back to you shortly. 🎉");
      } else {
        setStatusType("error");
        setStatusMessage(responseText || "Something went wrong. Please try again.");
      }
    } catch (error) {
      setStatusType("error");
      setStatusMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const infoItems = [
    { Icon: MailIcon,     label: "Email",    value: SOCIAL_LINKS.email,         href: `mailto:${SOCIAL_LINKS.email}`, copyable: true },
    { Icon: PhoneIcon,    label: "Phone",    value: SOCIAL_LINKS.phoneDisplay,  href: `tel:${SOCIAL_LINKS.phone}` },
    { Icon: LocationIcon, label: "Based in", value: "Waskaduwa, Sri Lanka 🇱🇰",  href: null },
    { Icon: ClockIcon,    label: "Open to",  value: "Junior Web Developer Roles", href: null },
  ];

  const statusColors = {
    success: "border-emerald-400/25 bg-emerald-500/10 text-emerald-300",
    error:   "border-red-500/25   bg-red-500/10   text-red-300",
    loading: "border-cyan-400/25  bg-cyan-500/10  text-cyan-200",
  };

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 md:py-28">
      <RevealOnScroll>
        <div className="mx-auto max-w-7xl">
          <div className="glass-panel rounded-[2rem] p-6 sm:p-10 lg:p-12 overflow-hidden">
            {/* Soft corner aurora */}
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/12 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-500/12 blur-3xl" />

            <div className="relative grid gap-10 lg:gap-14 lg:grid-cols-[0.95fr_1.05fr] items-start">

              {/* ── Left: Info ── */}
              <div>
                <div className="section-eyebrow text-cyan-400/90">
                  <span className="h-px w-6 bg-cyan-400/50" />
                  Get In Touch
                </div>
                <h2 className="section-title mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                  Let&apos;s build something{" "}
                  <span className="gradient-text">memorable together.</span>
                </h2>
                <p className="mt-4 max-w-md leading-7 text-slate-300/80 text-sm">
                  Seeking a Junior Web Developer role focused on responsive web applications and collaborative development. Reach out anytime — I reply within 24 hours.
                </p>

                <div className="mt-8 space-y-3">
                  {infoItems.map(item => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 transition hover:border-cyan-400/30 hover:bg-white/[0.05]"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-cyan-400/15 border border-cyan-400/20 text-cyan-300">
                          <item.Icon />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs text-slate-500">{item.label}</div>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="text-sm font-medium text-slate-200 hover:text-cyan-300 transition-colors break-all"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <div className="text-sm font-medium text-slate-200">{item.value}</div>
                          )}
                        </div>
                      </div>

                      {item.copyable && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="shrink-0 rounded-lg border border-white/[0.1] bg-white/[0.05] px-2.5 py-1.5 text-[0.70rem] font-medium text-slate-300 transition hover:border-cyan-400/40 hover:text-white cursor-pointer"
                        >
                          {copiedEmail ? "Copied ✓" : "Copy"}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Right: Form ── */}
              <div className="rounded-3xl border border-white/[0.08] bg-slate-950/45 p-6 sm:p-8 backdrop-blur-xl">
                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Full Name
                      </label>
                      <input type="text" id="name" name="name" required disabled={isSubmitting} className={inputClass} placeholder="Your name" />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Email Address
                      </label>
                      <input type="email" id="email" name="email" required disabled={isSubmitting} className={inputClass} placeholder="you@example.com" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Message
                    </label>
                    <textarea
                      id="message" name="message" required rows={5}
                      disabled={isSubmitting}
                      className={`${inputClass} resize-none`}
                      placeholder="Tell me about the role, project, or opportunity…"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full justify-center !rounded-xl disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Message
                        <SendIcon />
                      </>
                    )}
                  </button>

                  {statusMessage && (
                    <p
                      aria-live="polite"
                      className={`rounded-xl border px-4 py-3 text-sm font-medium text-center ${statusColors[statusType] ?? statusColors.loading}`}
                    >
                      {statusMessage}
                    </p>
                  )}
                </form>
              </div>

            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

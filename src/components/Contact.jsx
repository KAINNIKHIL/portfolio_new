import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import { FiCopy, FiCheck } from "react-icons/fi";

const EMAIL = "nikhilsinghkaintura@gmail.com";

const channels = [
  {
    label: "GitHub",
    value: "github.com/KAINNIKHIL",
    href: "https://github.com/KAINNIKHIL",
  },
  {
    label: "LinkedIn",
    value: "in/nikhil-singh-kaintura",
    href: "https://www.linkedin.com/in/nikhil-singh-kaintura",
  },
];

const serviceId = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;
const isEmailConfigured = Boolean(serviceId && templateId && publicKey);

const Contact = () => {
  const form = useRef(null);
  const [honeypot, setHoneypot] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast.success("Email address copied!");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy email address.");
    }
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    if (isSending || !form.current) return;

    // Honeypot spam check (kept in React state so nothing extra is sent to EmailJS)
    if (honeypot.trim() !== "") {
      form.current.reset();
      setHoneypot("");
      return;
    }

    const formData = new FormData(form.current);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) {
      toast.error("Please fill out all fields before sending.");
      return;
    }

    if (!isEmailConfigured) {
      const msg =
        "EmailJS keys are not configured in this environment. Please email directly.";
      setStatusMessage({ type: "error", text: msg });
      toast.error(msg);
      return;
    }

    setIsSending(true);
    setStatusMessage(null);

    try {
      await emailjs.sendForm(serviceId, templateId, form.current, {
        publicKey,
      });
      toast.success("Message sent successfully!");
      setStatusMessage({ type: "success", text: "Message sent successfully!" });
      form.current.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      const detail =
        error?.text || "Failed to send message. Please try again or email directly.";
      setStatusMessage({ type: "error", text: detail });
      toast.error(detail);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="line-b surface-bg theme-trans">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-10 line-b pb-6"
        >
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
            Contact
          </p>
          <h2 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            Get in <span className="italic text-accent theme-trans">touch</span>
            .
          </h2>
        </motion.div>

        {/* Two-column hairline-divided layout */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Left: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, amount: 0.2 }}
            className="md:col-span-5"
          >
            <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-faint">
              Direct Channels
            </p>

            <div className="line-y">
              {/* Email row with copy button */}
              <div className="flex items-center justify-between gap-3 line-b py-4">
                <a
                  href={`mailto:${EMAIL}`}
                  className="group min-w-0 flex-1 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                    Email
                  </span>
                  <span className="mt-0.5 block break-all text-sm font-medium text-ink transition-colors group-hover:text-[var(--accent)]">
                    {EMAIL}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="btn-outline inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  {copied ? (
                    <FiCheck className="text-sm text-accent" />
                  ) : (
                    <FiCopy className="text-sm" />
                  )}
                </button>
              </div>

              {/* GitHub & LinkedIn */}
              {channels.map((ch, idx) => (
                <a
                  key={ch.label}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-between gap-3 py-4 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    idx < channels.length - 1 ? "line-b" : ""
                  }`}
                >
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                      {ch.label}
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-medium text-ink transition-colors group-hover:text-[var(--accent)]">
                      {ch.value}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-faint transition-colors group-hover:text-[var(--accent)]"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>

            <p className="mt-6 text-[13px] leading-6 text-faint">
              Open to discussing web development, interesting projects, and
              full-stack opportunities.
            </p>
          </motion.div>

          {/* Right: EmailJS Form */}
          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-4 md:col-span-7 md:border-l md:pl-12"
            style={{ borderColor: "var(--line)" }}
          >
            {/* Honeypot spam protection (not named, omitted from EmailJS FormData) */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                type="text"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                autoComplete="name"
                required
                maxLength={100}
                className="ed-input"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted"
              >
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
                maxLength={254}
                className="ed-input"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                name="message"
                placeholder="Tell me about your idea or opportunity..."
                required
                maxLength={5000}
                className="ed-input resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                disabled={isSending}
                className="btn-primary inline-flex cursor-pointer items-center gap-2 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-3.5 w-3.5 animate-spin rounded-full border border-current border-t-transparent"
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message <span aria-hidden="true">→</span>
                  </>
                )}
              </button>

              <p className="text-xs text-faint">
                Your details are only used to respond to your message.
              </p>
            </div>

            {statusMessage && (
              <p
                role="status"
                className={`pt-1 font-mono text-[11px] ${
                  statusMessage.type === "error"
                    ? "text-[var(--danger)]"
                    : "text-accent"
                }`}
              >
                {statusMessage.text}{" "}
                {statusMessage.type === "error" && (
                  <a
                    href={`mailto:${EMAIL}`}
                    className="underline underline-offset-4"
                  >
                    {EMAIL}
                  </a>
                )}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MessageCircle, Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SectionLabel } from "@/components/SectionLabel";
import { TextReveal } from "@/components/animations/TextReveal";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { StaggerContainer, StaggerItem } from "@/components/animations/Stagger";
import type { Contact as ContactType } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ContactProps {
  contact: ContactType;
}

type FormStatus = "idle" | "loading" | "success" | "error";

export function Contact({ contact }: ContactProps) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;

    if (!accessKey) {
      setStatus("error");
      setErrorMsg(
        "The contact form isn't wired to an inbox yet. Email me directly and I'll set this up soon."
      );
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          email,
          message,
          subject: `New message from ${email} via portfolio`,
          from_name: email,
        }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
        setMessage("");
      } else {
        throw new Error("Submission failed");
      }
    } catch {
      setStatus("error");
      setErrorMsg(
        "Something went wrong sending that — try emailing directly instead."
      );
    }
  };

  return (
    <section id="contact" className="relative px-4 py-28 md:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionLabel number="06" label="contact" />

        <div className="mb-12 max-w-3xl">
          <TextReveal
            as="h2"
            className="font-display text-3xl font-semibold leading-tight text-white md:text-4xl lg:text-5xl"
          >
            Let&apos;s Connect
          </TextReveal>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <StaggerContainer stagger={0.1}>
            <StaggerItem>
              <p className="mb-8 text-lg leading-relaxed text-text-secondary">
                Have a project, question, or just want to talk shop? Drop a
                message below or reach me directly.
              </p>
            </StaggerItem>

            <StaggerItem>
              <a
                href={`mailto:${contact.email}`}
                className="group mb-4 flex items-center gap-4 rounded-xl glass p-4 transition-colors hover:bg-white/5"
              >
                <div className="rounded-full bg-accent/10 p-2.5 text-accent">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
                    Email
                  </p>
                  <p className="text-white transition-colors group-hover:text-accent">
                    {contact.email}
                  </p>
                </div>
              </a>
            </StaggerItem>

            <StaggerItem>
              <a
                href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                className="group mb-4 flex items-center gap-4 rounded-xl glass p-4 transition-colors hover:bg-white/5"
              >
                <div className="rounded-full bg-accent/10 p-2.5 text-accent">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
                    Phone
                  </p>
                  <p className="text-white transition-colors group-hover:text-accent">
                    {contact.phone}
                  </p>
                </div>
              </a>
            </StaggerItem>

            <StaggerItem>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group mb-4 flex items-center gap-4 rounded-xl glass p-4 transition-colors hover:bg-white/5"
              >
                <div className="rounded-full bg-accent/10 p-2.5 text-accent">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
                    WhatsApp
                  </p>
                  <p className="text-white transition-colors group-hover:text-accent">
                    {contact.phone}
                  </p>
                </div>
              </a>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-6 flex gap-4">
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full glass p-3 text-text-secondary transition-colors hover:text-white"
                  aria-label="GitHub"
                >
                <FaGithub size={20} />
              </a>
              <a
                href={contact.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "rounded-full glass p-3 text-text-secondary transition-colors hover:text-white",
                  contact.linkedInUrl === "#" && "opacity-60"
                )}
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>
              </div>
            </StaggerItem>
          </StaggerContainer>

          <motion.form
            onSubmit={handleSubmit}
            className="glass-card rounded-2xl p-6 md:p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-6">
              <label
                htmlFor="email"
                className="mb-2 block font-mono-label text-xs uppercase tracking-widest text-text-muted"
              >
                Your email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                placeholder="you@example.com"
              />
            </div>

            <div className="mb-6">
              <label
                htmlFor="message"
                className="mb-2 block font-mono-label text-xs uppercase tracking-widest text-text-muted"
              >
                Message
              </label>
              <textarea
                id="message"
                required
                minLength={10}
                maxLength={1000}
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="glass-input w-full resize-y rounded-xl px-4 py-3 text-sm"
                placeholder="Tell me about your project or just say hi..."
              />
            </div>

            <AnimatePresence mode="wait">
              {status !== "idle" && status !== "loading" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className={cn(
                    "mb-5 flex items-start gap-3 rounded-xl p-4 text-sm",
                    status === "success"
                      ? "bg-emerald-500/10 text-emerald-300"
                      : "bg-red-500/10 text-red-300"
                  )}
                >
                  {status === "success" ? (
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                  ) : (
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  )}
                  <div>
                    {status === "success" ? (
                      <p>Message sent — I&apos;ll get back to you soon.</p>
                    ) : (
                      <>
                        <p>{errorMsg}</p>
                        <p className="mt-1">
                          <a
                            href={`mailto:${contact.email}`}
                            className="underline underline-offset-2 hover:text-white"
                          >
                            {contact.email}
                          </a>
                        </p>
                      </>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <MagneticButton strength={0.2} className="w-full">
              <button
                type="submit"
                disabled={status === "loading" || !email || !message}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-black transition-shadow disabled:opacity-60 hover:shadow-[0_0_24px_rgba(245,158,11,0.35)]"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
              </button>
            </MagneticButton>

            <p className="mt-4 text-xs text-text-muted">
              // TODO: set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in .env.local for
              live delivery
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

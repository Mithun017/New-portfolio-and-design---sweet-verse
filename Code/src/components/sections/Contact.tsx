"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Github, Linkedin, Code2 } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { contactSchema, type ContactFormValues } from "@/lib/validation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const showPhone = import.meta.env.VITE_SHOW_PHONE === "true";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setStatus("sending");
    const mailtoUrl = `mailto:${PORTFOLIO.contact.email}?subject=${encodeURIComponent(
      `[SweetVerse] ${data.subject}`
    )}&body=${encodeURIComponent(`From: ${data.name} (${data.email})\n\n${data.message}`)}`;
    window.location.href = mailtoUrl;
    setStatus("sent");
    reset();
  };

  return (
    <section id="contact" className="bg-[#FFF9F5]/80 px-4 py-16 backdrop-blur-[2px] sm:px-6 sm:py-20 dark:bg-[#171324]/80">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeading
            label={PORTFOLIO.contact.label}
            heading={PORTFOLIO.contact.heading}
            subheading={PORTFOLIO.contact.description}
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Info */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-[#FFD6E5] bg-[#FFF0F3] p-6 shadow-pastel dark:border-[#C6A7FF]/20 dark:bg-[#251D35]">
              <h3 className="font-fredoka text-xl font-bold text-[#382C35] dark:text-[#FFF7FA]">
                Direct Contact
              </h3>
              <div className="mt-4 space-y-3 font-dm text-sm text-[#705F69] dark:text-[#D3C4DA]">
                <a
                  href={`mailto:${PORTFOLIO.contact.email}`}
                  className="flex items-center gap-2.5 text-[#382C35] hover:text-[#A83D68] dark:text-[#FFF7FA] dark:hover:text-[#FF9BC1]"
                >
                  <Mail className="h-4 w-4 text-[#A83D68]" />
                  {PORTFOLIO.contact.email}
                </a>
                {showPhone && (
                  <p className="text-xs">Phone: {PORTFOLIO.contact.phone}</p>
                )}
                <p className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#A83D68]" />
                  {PORTFOLIO.contact.location}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <a
                    href={PORTFOLIO.contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#382C35] shadow-sm transition hover:bg-[#FFD6E5] dark:bg-[#30263F] dark:text-[#FFF7FA]"
                  >
                    <Github className="h-3.5 w-3.5" /> GitHub
                  </a>
                  <a
                    href={PORTFOLIO.contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#382C35] shadow-sm transition hover:bg-[#FFD6E5] dark:bg-[#30263F] dark:text-[#FFF7FA]"
                  >
                    <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                  </a>
                  <a
                    href={PORTFOLIO.contact.leetcode}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#382C35] shadow-sm transition hover:bg-[#FFD6E5] dark:bg-[#30263F] dark:text-[#FFF7FA]"
                  >
                    <Code2 className="h-3.5 w-3.5" /> LeetCode
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#D8C5FF] bg-white p-6 shadow-pastel dark:border-[#C6A7FF]/20 dark:bg-[#251D35]">
              <h4 className="font-fredoka text-lg font-bold text-[#382C35] dark:text-[#FFF7FA]">
                Available For
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {PORTFOLIO.contact.availableFor.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-[#FFF0F3] px-3 py-1 font-dm text-xs text-[#382C35] dark:bg-[#30263F] dark:text-[#D3C4DA]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Pastel Envelope Contact Form */}
          <div className="rounded-3xl border-2 border-[#FFB7CE] bg-white p-6 shadow-pastel sm:p-8 lg:col-span-7 dark:border-[#C6A7FF]/30 dark:bg-[#251D35]">
            {status === "sent" ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="h-12 w-12 text-emerald-500" />
                <h3 className="mt-4 font-fredoka text-2xl font-bold text-[#382C35] dark:text-[#FFF7FA]">
                  Your message has been delivered!
                </h3>
                <p className="mt-2 font-dm text-sm text-[#705F69] dark:text-[#D3C4DA]">
                  Thank you for reaching out.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 rounded-full bg-[#E9DAFF] px-5 py-2 font-jakarta text-xs font-semibold text-[#382C35]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1 block font-jakarta text-xs font-semibold text-[#382C35] dark:text-[#FFF7FA]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      autoComplete="name"
                      {...register("name")}
                      placeholder="Your Name"
                      className="w-full rounded-2xl border border-[#FFD6E5] bg-[#FFF9F5] px-4 py-2.5 font-dm text-sm text-[#382C35] outline-none focus:border-[#A83D68] dark:border-[#30263F] dark:bg-[#171324] dark:text-[#FFF7FA]"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-rose-500">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1 block font-jakarta text-xs font-semibold text-[#382C35] dark:text-[#FFF7FA]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      autoComplete="email"
                      {...register("email")}
                      type="email"
                      placeholder="you@example.com"
                      className="w-full rounded-2xl border border-[#FFD6E5] bg-[#FFF9F5] px-4 py-2.5 font-dm text-sm text-[#382C35] outline-none focus:border-[#A83D68] dark:border-[#30263F] dark:bg-[#171324] dark:text-[#FFF7FA]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-500">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1 block font-jakarta text-xs font-semibold text-[#382C35] dark:text-[#FFF7FA]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    {...register("subject")}
                    placeholder="Internship / Collaboration / Hello!"
                    className="w-full rounded-2xl border border-[#FFD6E5] bg-[#FFF9F5] px-4 py-2.5 font-dm text-sm text-[#382C35] outline-none focus:border-[#A83D68] dark:border-[#30263F] dark:bg-[#171324] dark:text-[#FFF7FA]"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-rose-500">{errors.subject.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1 block font-jakarta text-xs font-semibold text-[#382C35] dark:text-[#FFF7FA]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    {...register("message")}
                    rows={4}
                    placeholder="Write your sweet message here..."
                    className="w-full rounded-2xl border border-[#FFD6E5] bg-[#FFF9F5] px-4 py-2.5 font-dm text-sm text-[#382C35] outline-none focus:border-[#A83D68] dark:border-[#30263F] dark:bg-[#171324] dark:text-[#FFF7FA]"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-500">{errors.message.message}</p>
                  )}
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-2 rounded-2xl bg-rose-50 p-3 text-xs text-rose-600 dark:bg-rose-950/40 dark:text-rose-300">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>
                      Something went wrong. Please try again or{" "}
                      <a
                        href={`mailto:${PORTFOLIO.contact.email}`}
                        className="font-semibold underline"
                      >
                        send me an email directly
                      </a>
                      .
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2 rounded-full bg-[#A83D68] px-6 py-3 font-jakarta text-sm font-semibold text-white shadow-pastel transition hover:opacity-95 disabled:opacity-60 dark:bg-[#FF9BC1] dark:text-[#171324]"
                >
                  <Send className="h-4 w-4" />
                  {status === "sending" ? "Sending..." : "Send a Sweet Message"}
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

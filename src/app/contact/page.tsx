"use client";

import React, { useState } from "react";
import { ArrowUpRight, Calendar, Mail, MessageCircle, Send } from "lucide-react";
import { motion } from "framer-motion";
import { EncryptedText } from "@/components/ui/EncryptedText";
import { PROFILE } from "@/data/portfolioData";

export default function ContactRoute() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className="min-h-screen w-full bg-black text-[#f5f5f7] pt-24 sm:pt-28 lg:pt-32 pb-20 sm:pb-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="space-y-4 max-w-3xl"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#d2d2da]">
            <span className="h-2 w-2 rounded-full bg-[#1d4dff] shadow-[0_0_10px_#1d4dff]" />
            <EncryptedText
              text={`Available for Q1/Q2 projects · ${PROFILE.location}`}
              encryptedClassName="text-[#1d4dff] font-mono"
            />
          </div>

          <h1 className="text-[clamp(2.8rem,7.5vw,6.5rem)] font-extrabold tracking-[-0.045em] leading-[0.94] text-white">
            <EncryptedText
              text="Let's "
              encryptedClassName="text-[#1d4dff] font-mono"
            />
            <EncryptedText
              text="work together."
              className="serif-italic font-normal text-[#dfe3f0]"
              encryptedClassName="text-[#1d4dff] font-mono not-italic"
            />
          </h1>

          <p className="text-base sm:text-lg text-[#8a8a93]">
            <EncryptedText
              text="Have an app, website, or product idea in mind? Reach out directly or drop a project brief below."
              encryptedClassName="text-[#1d4dff] font-mono"
            />
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <a
            href={`mailto:${PROFILE.email}?subject=Project%20Inquiry%20for%20Akash`}
            className="group relative overflow-hidden rounded-3xl border border-[#7d94ff]/40 p-6 sm:p-8 flex flex-col justify-between min-h-[190px] sm:min-h-[220px] transition-transform duration-300 hover:-translate-y-1.5"
            style={{
              background:
                "radial-gradient(circle at 20% 15%, #2b5cff 0%, #1433b8 52%, #081038 100%)",
            }}
          >
            <div className="flex items-center justify-between">
              <Calendar className="h-6 w-6 text-white" />
              <ArrowUpRight className="h-5 w-5 text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-1">
                <EncryptedText
                  text="Start a conversation"
                  encryptedClassName="text-white/80 font-mono"
                />
              </h2>
              <p className="text-sm text-white/80">
                <EncryptedText
                  text="Discuss scope, timeline & architecture"
                  encryptedClassName="text-white/75 font-mono"
                />
              </p>
            </div>
          </a>

          <a
            href={PROFILE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group pearl-surface rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[190px] sm:min-h-[220px] transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25"
          >
            <div className="flex items-center justify-between">
              <MessageCircle className="h-6 w-6 text-[#1d4dff]" />
              <ArrowUpRight className="h-5 w-5 text-[#8a8a93] group-hover:text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-1">
                <EncryptedText
                  text="Chat on WhatsApp"
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </h2>
              <p className="text-sm text-[#8a8a93]">
                <EncryptedText
                  text={PROFILE.phone}
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </p>
            </div>
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="sm:col-span-2 lg:col-span-1 group pearl-surface rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[190px] sm:min-h-[220px] transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25"
          >
            <div className="flex items-center justify-between">
              <Mail className="h-6 w-6 text-white" />
              <ArrowUpRight className="h-5 w-5 text-[#8a8a93] group-hover:text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-1">
                <EncryptedText
                  text="Email me"
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </h2>
              <p className="text-sm text-[#8a8a93] break-all">
                <EncryptedText
                  text={PROFILE.email}
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </p>
            </div>
          </a>
        </div>

        <div className="pearl-surface rounded-3xl sm:rounded-[2rem] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7d94ff]">
                →{" "}
                <EncryptedText
                  text="Project Brief"
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </span>
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-white">
                <EncryptedText
                  text="Send a direct message."
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </h2>
              <p className="text-sm text-[#8a8a93] leading-relaxed">
                <EncryptedText
                  text="Share a quick note about what you're building and I'll get back to you shortly."
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </p>
            </div>

            <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-sm text-white placeholder:text-[#6e6e77] outline-none focus:border-[#1d4dff] transition-colors"
                />
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-sm text-white placeholder:text-[#6e6e77] outline-none focus:border-[#1d4dff] transition-colors"
                />
              </div>

              <input
                type="tel"
                placeholder="Phone (optional)"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-sm text-white placeholder:text-[#6e6e77] outline-none focus:border-[#1d4dff] transition-colors"
              />

              <textarea
                rows={4}
                required
                placeholder="Tell me about your app, website, or timeline..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-sm text-white placeholder:text-[#6e6e77] outline-none focus:border-[#1d4dff] transition-colors resize-none"
              />

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 rounded-full bg-white hover:bg-[#e5e9f5] disabled:opacity-50 px-7 py-3 text-sm font-semibold text-black transition-all"
                >
                  <Send className="h-4 w-4 text-[#1d4dff]" />
                  <span>
                    {status === "sending" ? "Sending..." : "Send Message"}
                  </span>
                </button>

                {status === "sent" ? (
                  <span className="text-sm text-[#7d94ff]">
                    Message sent — thank you!
                  </span>
                ) : null}
                {status === "error" ? (
                  <span className="text-sm text-red-400">
                    Could not send right now — please click Email above.
                  </span>
                ) : null}
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}

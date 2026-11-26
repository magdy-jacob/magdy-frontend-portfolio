"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { DEVELOPER_INFO } from "../../data/portfolio-data";
import SpecularButton from "../3d/SpecularButton";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Client Website",
    budget: "$500 – $1,500",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("magdyjacob0@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message. Please try again.");
      }

      setSubmitted(true);
    } catch (err: unknown) {
      console.error("Form submit error:", err);
      const msg =
        err instanceof Error
          ? err.message
          : "Failed to deliver message. Please reach out directly via email.";
      setErrorMessage(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Left Column: Direct Contact Info & Availability */}
      <div className="lg:col-span-5 space-y-6">
        {/* Availability Card */}
        <div className="p-8 rounded-3xl bg-[#ffffff] border border-[#e5dfd5] shadow-sm space-y-4">
          <h2 className="text-2xl font-bold text-[#111210]">
            Let&apos;s build something{" "}
            <span className="text-[#ff5b13]">impactful.</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#5c5850] leading-relaxed">
            Whether you need a new public website, an enterprise dashboard
            interface, or consultation on Next.js frontend performance, my inbox
            is open.
          </p>

          <div className="pt-4 border-t border-[#f0ece4] space-y-3">
            <div>
              <span className="block text-[11px] text-[#8a857b] uppercase font-bold tracking-wider">
                Direct Email
              </span>
              <div className="mt-1 flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#faf7f2] border border-[#e5dfd5]">
                <span className="text-xs font-mono font-semibold text-[#111210] truncate">
                  magdyjacob0@gmail.com
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="flex-shrink-0 px-3 py-1 rounded-lg bg-[#111210] text-[#faf7f2] hover:bg-[#ff5b13] hover:text-[#111210] text-[11px] font-bold transition-all"
                >
                  {copied ? "Copied! ✓" : "Copy"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Channels Card */}
        <div className="p-6 rounded-3xl bg-[#ffffff] border border-[#e5dfd5] shadow-sm">
          <h3 className="text-sm font-bold text-[#111210] mb-3">
            Developer Profiles
          </h3>
          <div className="flex flex-col gap-2.5">
            <a
              href={DEVELOPER_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-3 rounded-2xl bg-[#faf7f2] hover:bg-[#ff5b13]/10 hover:border-[#ff5b13]/40 border border-[#e5dfd5] text-xs font-semibold text-[#111210] transition-all"
            >
              <div className="flex items-center gap-2.5">
                <span>💻</span>
                <span>GitHub Repository</span>
              </div>
              <span className="text-gray-400">↗</span>
            </a>

            <a
              href="mailto:magdyjacob0@gmail.com"
              className="flex items-center justify-between p-3 rounded-2xl bg-[#faf7f2] hover:bg-[#ff5b13]/10 hover:border-[#ff5b13]/40 border border-[#e5dfd5] text-xs font-semibold text-[#111210] transition-all"
            >
              <div className="flex items-center gap-2.5">
                <span>✉️</span>
                <span>Open Mail Client</span>
              </div>
              <span className="text-gray-400">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* Right Column: Contact Form */}
      <div className="lg:col-span-7">
        <div className="p-8 sm:p-10 rounded-3xl bg-[#ffffff] border border-[#e5dfd5] shadow-md">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12 text-center space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center text-3xl mx-auto">
                ✓
              </div>
              <h3 className="text-2xl font-bold text-[#111210]">
                Message Received!
              </h3>
              <p className="text-sm text-[#5c5850] max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{formData.name}</strong>. I will review your
                note regarding <em>{formData.projectType}</em> and reply to{" "}
                <strong>{formData.email}</strong> shortly.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      projectType: "Client Website",
                      budget: "$500 – $1,500",
                      message: "",
                    });
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#111210] text-[#faf7f2] text-xs font-bold hover:bg-[#ff5b13] hover:text-[#111210] transition-all"
                >
                  Send Another Message
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-[#111210]">
                  Send a Direct Message
                </h2>
                <p className="text-xs text-[#736e65] mt-1">
                  Fill in your project details and I will get back to you
                  promptly.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-[#111210] uppercase tracking-wider mb-1.5">
                    Your Name <span className="text-[#ff5b13]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-4 py-3 rounded-2xl text-xs bg-[#faf7f2] border border-[#e5dfd5] text-[#111210] placeholder-[#8a857b] focus:outline-none focus:border-[#ff5b13] focus:bg-white transition-all"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-bold text-[#111210] uppercase tracking-wider mb-1.5">
                    Email Address <span className="text-[#ff5b13]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-2xl text-xs bg-[#faf7f2] border border-[#e5dfd5] text-[#111210] placeholder-[#8a857b] focus:outline-none focus:border-[#ff5b13] focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Project Type */}
              <div>
                <label className="block text-xs font-bold text-[#111210] uppercase tracking-wider mb-2">
                  What kind of project is this?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    "Client Website",
                    "Next.js Web App",
                    "UI/UX & Animation",
                    "Enterprise Portal",
                    "Design to Code",
                    "Consulting / Other",
                  ].map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() =>
                        setFormData({ ...formData, projectType: type })
                      }
                      className={`px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-center border ${
                        formData.projectType === type
                          ? "bg-[#ff5b13] text-[#111210] border-[#ff5b13] font-bold shadow-sm"
                          : "bg-[#faf7f2] text-[#5c5850] border-[#e5dfd5] hover:bg-white"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold text-[#111210] uppercase tracking-wider mb-1.5">
                  Project Scope & Message{" "}
                  <span className="text-[#ff5b13]">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell me about your goals, timelines, and technical requirements..."
                  className="w-full px-4 py-3 rounded-2xl text-xs bg-[#faf7f2] border border-[#e5dfd5] text-[#111210] placeholder-[#8a857b] focus:outline-none focus:border-[#ff5b13] focus:bg-white transition-all resize-none"
                />
              </div>

              {/* Error Notification */}
              {errorMessage && (
                <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-600 text-xs flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold">⚠️</span>
                    <span>{errorMessage}</span>
                  </div>
                  <a
                    href="mailto:magdyjacob0@gmail.com"
                    className="font-bold underline text-red-700 hover:text-red-800"
                  >
                    Email Directly
                  </a>
                </div>
              )}

              {/* Submit CTA with Specular Button */}
              <div className="w-full">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-transparent border-0 p-0 focus:outline-none"
                >
                  <SpecularButton
                    variant="orange"
                    size="lg"
                    className="w-full pointer-events-none"
                  >
                    {submitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-[#111210] border-t-transparent rounded-full animate-spin"></span>
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <span>Submit Inquiry →</span>
                    )}
                  </SpecularButton>
                </button>
              </div>

              <p className="text-[11px] text-[#8a857b] text-center">
                Prefer direct communication? Email me at{" "}
                <a
                  href="mailto:magdyjacob0@gmail.com"
                  className="text-[#ff5b13] font-semibold underline"
                >
                  magdyjacob0@gmail.com
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

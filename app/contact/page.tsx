import type { Metadata } from "next";
import ContactForm from "../../components/contact/ContactForm";
import TextLoop from "../../components/3d/TextLoop";
import BalatroBackground from "../../components/3d/BalatroBackground";

export const metadata: Metadata = {
  title: "Contact | Magdy Jacob Frontend Developer",
  description:
    "Get in touch with Magdy Jacob for frontend engineering, Next.js web application development, responsive client websites, and UI/UX design implementation.",
};

export default function ContactPage() {
  const faqs = [
    {
      q: "What technologies and frameworks do you build with?",
      a: "My primary stack centers on React 19, Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion. I also integrate with backend APIs (REST, Axios) and headless platforms like Supabase.",
    },
    {
      q: "Are you available for international / remote work?",
      a: "Yes. I have extensive experience working remotely from Egypt for international clients (such as ENSERV in Qatar) with disciplined async communication, GitHub workflows, and flexible timezone overlap.",
    },
    {
      q: "What is your typical project timeline?",
      a: "Landing pages and portfolio sites typically take 1 to 2 weeks. Comprehensive Next.js web applications, dashboards, or multi-page platforms usually range from 3 to 6 weeks depending on requirements.",
    },
    {
      q: "How do you ensure web performance and accessibility?",
      a: "I write clean semantic HTML, follow WCAG AA color contrast guidelines, leverage Next.js image optimization, and craft motion with respect for user preferences (prefers-reduced-motion).",
    },
  ];

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Header with Balatro Background & Text Loop */}
        <div className="relative rounded-3xl overflow-hidden bg-[#111210] p-8 sm:p-14 text-white shadow-2xl border border-white/10">
          <BalatroBackground className="absolute inset-0 z-0 opacity-40 pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#ff5b13] text-xs font-bold uppercase tracking-wider border border-white/15 backdrop-blur-md">
              <span>✦</span>
              <span>Direct Inquiry · Studio 2026</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Let&apos;s Build Your Next <br />
              <TextLoop
                texts={[
                  "High-Performance Web App",
                  "Interactive 3D Experience",
                  "Enterprise SaaS Dashboard",
                  "Next.js E-Commerce Platform",
                  "Design System & UI Library",
                ]}
                className="text-[#ff5b13] font-black"
              />
            </h1>

            <p className="text-sm sm:text-base text-[#cfc8bc] max-w-2xl leading-relaxed">
              Have a project concept, need dedicated frontend engineering, or considering a contract or full-time hire? Send a note below or reach out directly.
            </p>
          </div>
        </div>

        {/* Contact Form Section */}
        <ContactForm />

        {/* FAQ Section */}
        <div className="pt-12 border-t border-[#e5dfd5]">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold text-[#ff5b13] uppercase tracking-wider">
              ✦ Common Inquiries
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111210] mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white border border-[#e5dfd5] shadow-sm hover:border-[#ff5b13]/50 transition-all"
              >
                <h3 className="text-base font-bold text-[#111210] mb-2 flex items-start gap-2">
                  <span className="text-[#ff5b13] font-mono">Q.</span>
                  <span>{faq.q}</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#5c5850] leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

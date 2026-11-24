import type { Metadata } from "next";
import ContactForm from "../../components/contact/ContactForm";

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
        {/* Page Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#111210]/5 text-[#ff5b13] text-xs font-bold uppercase tracking-wider mb-4 border border-[#111210]/10">
            <span>✦</span>
            <span>Get in Touch</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-[#111210] tracking-tight leading-[1]">
            Let&apos;s Start a <br />
            <span className="text-[#ff5b13]">Conversation.</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#5c5850] leading-relaxed">
            Have a project concept, need freelance frontend development, or considering a full-time hire? Send a note or reach out directly via email.
          </p>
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

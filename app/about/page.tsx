import type { Metadata } from "next";
import Link from "next/link";
import { DEVELOPER_INFO, EXPERIENCES } from "../../data/portfolio-data";

export const metadata: Metadata = {
  title: "About | Magdy Jacob Frontend Developer",
  description:
    "Learn about Magdy Jacob, his professional frontend experience at ENSERV, client websites, Space Tech training, education at Alexandria University, and technical skills.",
};

export default function AboutPage() {
  const skillCategories = [
    {
      title: "Core Technologies",
      icon: "⚡",
      skills: ["React 19", "Next.js (App Router)", "TypeScript", "JavaScript (ESNext)", "HTML5 & Semantic Markup"],
    },
    {
      title: "Styling & Motion",
      icon: "🎨",
      skills: ["Tailwind CSS v4", "Framer Motion (motion/react)", "CSS3 & Flex/Grid", "Responsive Layouts", "Dark / Light Themes"],
    },
    {
      title: "State & Architecture",
      icon: "🧩",
      skills: ["React Context", "Custom Hooks", "Axios & REST APIs", "Supabase", "Bilingual i18n Localization"],
    },
    {
      title: "Tools & Collaboration",
      icon: "🛠️",
      skills: ["Git & GitHub", "Vite", "Figma to Code", "VS Code", "Netlify & Vercel Deployments"],
    },
  ];

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        {/* Intro Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#111210]/5 text-[#ff5b13] text-xs font-bold uppercase tracking-wider border border-[#111210]/10">
              <span>✦</span>
              <span>The Developer Behind The Interfaces</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-[#111210] tracking-tight leading-[0.95]">
              Hi, I&apos;m <span className="text-[#ff5b13]">Magdy Jacob.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#5c5850] max-w-2xl leading-relaxed">
              I am a Frontend Developer based in Alexandria, Egypt. I specialize in building responsive, accessible, and visually captivating web applications with TypeScript, React, and Next.js.
            </p>

            <p className="text-sm text-[#736e65] max-w-2xl leading-relaxed">
              My hands-on experience ranges from building enterprise management suites and financial approval dashboards for ENSERV, to crafting bespoke client websites and collaborative learning platforms. I believe that extraordinary software happens at the intersection of crisp design aesthetics, fluid animation, and robust, maintainable architecture.
            </p>

            {/* Quick Badges Strip */}
            <div className="pt-4 flex flex-wrap gap-3 text-xs font-semibold">
              <span className="px-4 py-2 rounded-full bg-[#111210] text-[#faf7f2]">
                📍 Alexandria, Egypt
              </span>
              <span className="px-4 py-2 rounded-full bg-[#ff5b13] text-[#111210]">
                🟢 Available for Projects
              </span>
              <span className="px-4 py-2 rounded-full bg-white border border-[#e5dfd5] text-[#5c5850]">
                🗣️ Arabic (Native) & English (Fluent)
              </span>
            </div>
          </div>

          {/* Right Highlight Box (Inspired by Image 3) */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl bg-[#111210] text-[#faf7f2] p-8 shadow-2xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#ff5b13]/20 blur-3xl pointer-events-none" />
              <div className="text-4xl text-[#ff5b13] mb-4">“</div>
              <p className="text-sm text-[#d5cfc5] leading-relaxed italic">
                “Good design is incomplete without robust code. I prioritize clean components, smooth frame rates, and honesty in every project I ship.”
              </p>
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <div>
                  <strong className="block text-white font-bold">{DEVELOPER_INFO.name}</strong>
                  <span className="text-[#a39e94]">Frontend Engineer</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#ff5b13] text-[#111210] flex items-center justify-center font-bold">
                  MJ
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Work Experience Section */}
        <div className="space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ff5b13] mb-2">
              <span>✦</span>
              <span>Career History & Background</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111210] tracking-tight">
              Experience, <span className="text-[#ff5b13]">Without the Fluff.</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#736e65] mt-1 max-w-xl">
              Authentic record of company contributions, independent client contracts, and engineering training.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {EXPERIENCES.map((exp, idx) => (
              <div
                key={idx}
                className="group p-6 sm:p-8 rounded-3xl bg-white border border-[#e5dfd5] hover:border-[#ff5b13]/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#f0ece4]">
                  <div>
                    <span className="text-xs font-mono font-bold text-[#ff5b13] tracking-wider uppercase">
                      {exp.period}
                    </span>
                    <h3 className="text-2xl font-bold text-[#111210] group-hover:text-[#ff5b13] transition-colors mt-0.5">
                      {exp.company}
                    </h3>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#111210]/5 text-[#111210]">
                      {exp.role}
                    </span>
                    <span className="block text-[11px] text-[#8a857b] mt-1">
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm text-[#5c5850] leading-relaxed">
                  {exp.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#faf7f2] text-[#423e37] border border-[#e5dfd5]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills & Technical Matrix (Inspired by Image 3) */}
        <div className="space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ff5b13] mb-2">
              <span>✦</span>
              <span>Technical Arsenal</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111210] tracking-tight">
              Skills & <span className="text-[#ff5b13]">Expertise.</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#736e65] mt-1">
              Tools, frameworks, and workflows leveraged on a daily basis.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((cat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white border border-[#e5dfd5] shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{cat.icon}</span>
                  <h3 className="text-base font-bold text-[#111210]">{cat.title}</h3>
                </div>
                <ul className="space-y-2 text-xs text-[#5c5850]">
                  {cat.skills.map((s, sIdx) => (
                    <li key={sIdx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ff5b13]"></span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education Background Section */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#111210] text-[#faf7f2] border border-white/10 shadow-xl relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="text-xs font-mono text-[#ff5b13] uppercase tracking-wider">
                Education Background
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {DEVELOPER_INFO.education.institution}
              </h3>
              <p className="text-sm text-[#ff5b13] font-semibold">
                {DEVELOPER_INFO.education.faculty} · {DEVELOPER_INFO.education.degree}
              </p>
              <p className="text-xs sm:text-sm text-[#a39e94] max-w-xl leading-relaxed">
                Academic engineering education cultivating rigorous systematic problem solving, mathematical thinking, and structured project execution, complementing independent frontend software mastery.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
              <span className="text-3xl font-black text-[#ff5b13] font-mono">
                2023 — 2027
              </span>
              <span className="text-xs text-[#a39e94] mt-1">Expected Graduation</span>
            </div>
          </div>
        </div>

        {/* Honest Scope Note */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#e5dfd5] space-y-4">
          <h3 className="text-lg font-bold text-[#111210] flex items-center gap-2">
            <span className="text-[#ff5b13]">✦</span>
            <span>Honesty & Scope Transparency</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#736e65] leading-relaxed">
            The portfolio clearly delineates website implementation from the creative work displayed inside it. Template customizations, frontend-only interfaces, and team contributions are distinctly labeled on every single project. A screenshot demonstrates the user interface, not that third-party video content or every backend feature belongs to me.
          </p>
          <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-[#ff5b13] hover:text-[#d94500]"
            >
              <span>Explore All Projects</span>
              <span>→</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-[#111210] hover:text-[#ff5b13]"
            >
              <span>Initiate Contact</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

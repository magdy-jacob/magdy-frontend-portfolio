import type { Metadata } from "next";
import Link from "next/link";
import { DEVELOPER_INFO, EXPERIENCES } from "../../data/portfolio-data";
import ScrollStack from "../../components/3d/ScrollStack";
import SpecularButton from "../../components/3d/SpecularButton";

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

        {/* Scroll Stack: Career, Research, Education & Skills */}
        <div className="space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ff5b13] mb-2">
              <span>✦</span>
              <span>Interactive Career Stack</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111210] tracking-tight">
              Scroll Stack <span className="text-[#ff5b13]">Dossier.</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#736e65] mt-1 max-w-xl">
              Scroll down to watch each career milestone, research training, and academic achievement stack dynamically into a deck.
            </p>
          </div>

          <ScrollStack
            items={[
              {
                title: EXPERIENCES[0].company,
                subtitle: EXPERIENCES[0].role,
                tag: "Enterprise Engineering",
                period: EXPERIENCES[0].period,
                content: (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#ff5b13] text-[#111210]">
                        {EXPERIENCES[0].role}
                      </span>
                      <span className="text-xs font-mono text-[#a39e94]">
                        {EXPERIENCES[0].location}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-[#cfc8bc] leading-relaxed">
                      {EXPERIENCES[0].description}
                    </p>

                    <div className="pt-2">
                      <h4 className="text-xs font-mono font-bold text-[#ff5b13] uppercase mb-2">
                        Tech Stack & Workflows
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {EXPERIENCES[0].skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-3 py-1 rounded-lg text-xs font-semibold bg-white/5 border border-white/10 text-white"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                title: EXPERIENCES[1].company,
                subtitle: EXPERIENCES[1].role,
                tag: "Applied AI & Scientific Research",
                period: EXPERIENCES[1].period,
                content: (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#ff5b13] text-[#111210]">
                        {EXPERIENCES[1].role}
                      </span>
                      <span className="text-xs font-mono text-[#a39e94]">
                        {EXPERIENCES[1].location}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-[#cfc8bc] leading-relaxed">
                      {EXPERIENCES[1].description}
                    </p>

                    <div className="pt-2">
                      <h4 className="text-xs font-mono font-bold text-[#ff5b13] uppercase mb-2">
                        Core Competencies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {EXPERIENCES[1].skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-3 py-1 rounded-lg text-xs font-semibold bg-white/5 border border-white/10 text-white"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                title: DEVELOPER_INFO.education.institution,
                subtitle: `${DEVELOPER_INFO.education.faculty} · ${DEVELOPER_INFO.education.degree}`,
                tag: "Academic Foundation",
                period: "2023 — 2027",
                content: (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#ff5b13] text-[#111210]">
                        {DEVELOPER_INFO.education.faculty}
                      </span>
                      <span className="text-xs font-mono text-[#a39e94]">
                        {DEVELOPER_INFO.education.degree}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-[#cfc8bc] leading-relaxed">
                      Rigorous systematic engineering education fostering mathematical reasoning, algorithmic analysis, and structured software architecture, supporting high-standard code quality and problem solving.
                    </p>

                    <div className="pt-2 flex flex-wrap gap-2">
                      <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-white/5 border border-white/10 text-white">
                        Computer Science Foundations
                      </span>
                      <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-white/5 border border-white/10 text-white">
                        Algorithmic Logic
                      </span>
                      <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-white/5 border border-white/10 text-white">
                        Data Structures
                      </span>
                    </div>
                  </div>
                ),
              },
              {
                title: "Technical Arsenal & Engineering Matrix",
                subtitle: "Modern Frontend Stack & Tools",
                tag: "Skill Matrix",
                period: "2026 Ready",
                content: (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {skillCategories.map((cat, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-xl">{cat.icon}</span>
                          <h4 className="text-sm font-bold text-white">
                            {cat.title}
                          </h4>
                        </div>
                        <ul className="space-y-1.5 text-xs text-[#a39e94]">
                          {cat.skills.map((s, sIdx) => (
                            <li key={sIdx} className="flex items-center gap-1.5">
                              <span className="text-[#ff5b13]">✦</span>
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ),
              },
            ]}
          />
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

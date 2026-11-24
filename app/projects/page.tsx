import type { Metadata } from "next";
import ProjectsGallery from "../../components/projects/ProjectsGallery";

export const metadata: Metadata = {
  title: "Projects | Magdy Jacob Frontend Portfolio",
  description:
    "Explore 17+ client websites, application demos, creative portfolios, and frontend showcases engineered by Magdy Jacob with Next.js, React, and TypeScript.",
};

export default function ProjectsPage() {
  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111210]/5 text-[#ff5b13] text-xs font-bold uppercase tracking-wider mb-4 border border-[#111210]/10">
            <span>✦</span>
            <span>Comprehensive Portfolio</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-[#111210] tracking-tight leading-[1]">
            Featured Work & <br />
            <span className="text-[#ff5b13]">Frontend Engineering.</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#5c5850] leading-relaxed">
            A complete catalog of 17+ real-world client websites, application demos, interactive showcases, and visual studies. Every entry highlights authentic implementation scope and tech stack.
          </p>
        </div>

        {/* Interactive Gallery */}
        <ProjectsGallery />
      </div>
    </div>
  );
}

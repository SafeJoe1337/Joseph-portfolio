"use client";

import React, { useRef, useState } from "react";

interface Project {
  title: string;
  category: string;
  role: string;
  description: string;
  architecture: string;
  stack: string[];
}

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  pdfUrl: string; // Path to your PDF inside public/certificates/
}

const PROJECTS: Project[] = [
  {
    title: "AI-Integrated Dialect Disaster Response HelpDesk",
    category: "CAPSTONE SYSTEM",
    role: "Lead Developer & ML Engineer",
    description:
      "Emergency triage and native-dialect translation platform built for University DRRMO operations in Zamboanga City, processing Chavacano, Bisaya, and Tausug incident reports in real time.",
    architecture:
      "Pairs a fine-tuned multilingual BERT classifier (8,918 cleaned regional entries) via Flask with the Gemini API (gemini-3.5-flash-lite) grounded in a custom native dialect glossary, backed by PHP, MySQL, and MapTiler geolocation.",
    stack: [
      "Gemini API",
      "BERT (PyTorch)",
      "Python / Flask",
      "PHP",
      "MySQL",
      "MapTiler",
    ],
  },
  {
    title: "ZPPSU Campus Event Management System",
    category: "FULL-STACK PLATFORM",
    role: "Full-Stack Developer",
    description:
      "University event operations platform automating QR code attendance tracking, live notifications, attendee feedback, leaderboards, and instant digital certificates.",
    architecture:
      "Relational MySQL backend with automated verification triggers to eliminate manual attendance reconciliation across campus events.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML/CSS", "QR Integration"],
  },
  {
    title: "ReadSmart EPUB Reader",
    category: "MOBILE APPLICATION",
    role: "Mobile Developer",
    description:
      "Lightweight cross-platform mobile EPUB reader engineered with persistent text highlighting, chapter indexing, and offline bookmarking.",
    architecture:
      "Built in Flutter and Dart with local state persistence for fast offline rendering.",
    stack: ["Flutter", "Dart", "Local Storage"],
  },
];

// Replace these placeholders with your actual PDF filenames inside public/certificates/
const CERTIFICATES: Certificate[] = [
  {
    title: "Your First Certificate Title",
    issuer: "Issuing Organization / ZPPSU",
    date: "2026",
    pdfUrl: "/certificates/cert-1.pdf",
  },
  {
    title: "Your Second Certificate Title",
    issuer: "Issuing Organization",
    date: "2026",
    pdfUrl: "/certificates/cert-2.pdf",
  },
  {
    title: "Your Third Certificate Title",
    issuer: "Issuing Organization",
    date: "2026",
    pdfUrl: "/certificates/cert-3.pdf",
  },
];

const SKILLS = [
  {
    category: "AI & Data Pipelines",
    items: [
      "Gemini API (Glossary Grounding)",
      "BERT / Hugging Face",
      "Python & PyTorch",
      "Regional Dataset Curation",
    ],
  },
  {
    category: "Full-Stack Engineering",
    items: [
      "Next.js & React",
      "Tailwind CSS",
      "PHP & MySQL",
      "REST API Architecture",
    ],
  },
  {
    category: "Network & System Ops",
    items: [
      "Wireshark (Packet Analysis)",
      "TCP/IP & Traffic Inspection",
      "Windows & Linux Environments",
      "Local Server & API Debugging",
    ],
  },
];

export default function Portfolio() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollBy({
      left: direction === "left" ? -380 : 380,
      behavior: "smooth",
    });
  };

  return (
    <main className="min-h-screen bg-[#060a0c] text-[#e4e8e6] selection:bg-teal-500/25 selection:text-teal-200 relative overflow-x-hidden">
      {/* Subtle Top-Left Abyssal Teal & Tarnished Gold Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(45,212,191,0.07),transparent_45%),radial-gradient(circle_at_90%_85%,rgba(197,160,89,0.05),transparent_45%)]"
      />

      {/* Full-Width Split Grid Container */}
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT RAIL: Sticky Identity, Navigation & Skills */}
          <aside className="lg:col-span-4 lg:sticky lg:top-16 space-y-12 border-b lg:border-b-0 lg:border-r border-zinc-800/70 pb-10 lg:pb-0 lg:pr-10">
            {/* Identity Block */}
            <header className="space-y-4">
              <div className="flex items-center gap-2.5 text-[11px] font-mono tracking-[0.2em] uppercase text-teal-400">
                <span className="h-1.5 w-1.5 rotate-45 bg-[#c5a059]" />
                <span>Systems Architect</span>
              </div>

              <h1 className="text-4xl xl:text-5xl font-serif font-semibold tracking-wider text-[#f3efe6]">
                JOSEPH
              </h1>

              <p className="text-xs font-mono tracking-widest uppercase text-zinc-500">
                Zamboanga City, Philippines
              </p>

              <p className="text-sm text-zinc-400 leading-relaxed font-light pt-2">
                Full-stack developer and AI systems builder crafting resilient
                software—from multilingual disaster-response NLP pipelines powered by{" "}
                <span className="text-[#e4e8e6] font-normal">Gemini & BERT</span>{" "}
                to automated campus platforms and mobile applications.
              </p>

              {/* Left-Aligned Navigation Links */}
              <nav className="flex flex-col space-y-2.5 pt-4 text-xs font-mono tracking-widest uppercase">
                <a
                  href="#projects"
                  className="group flex items-center gap-3 text-zinc-400 hover:text-teal-300 transition-colors"
                >
                  <span className="h-px w-4 bg-zinc-700 group-hover:w-8 group-hover:bg-teal-400 transition-all" />
                  <span>01. Selected Projects</span>
                </a>
                <a
                  href="#certificates"
                  className="group flex items-center gap-3 text-zinc-400 hover:text-teal-300 transition-colors"
                >
                  <span className="h-px w-4 bg-zinc-700 group-hover:w-8 group-hover:bg-teal-400 transition-all" />
                  <span>02. Certificates</span>
                </a>
                <a
                  href="https://github.com/safejoe1337"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 text-[#c5a059] hover:text-[#f3efe6] transition-colors pt-2"
                >
                  <span className="h-px w-4 bg-[#c5a059]/60 group-hover:w-8 group-hover:bg-[#c5a059] transition-all" />
                  <span>GitHub (@safejoe1337) ↗</span>
                </a>
              </nav>
            </header>

            {/* Compact Technical Stack in Left Rail */}
            <section id="skills" className="space-y-6 pt-4 border-t border-zinc-800/70">
              <h2 className="text-xs font-serif tracking-[0.25em] uppercase text-[#c5a059]">
                Technical Stack
              </h2>

              <div className="space-y-5">
                {SKILLS.map((group) => (
                  <div key={group.category} className="space-y-2">
                    <h3 className="text-[11px] font-mono tracking-widest uppercase text-teal-400/90">
                      {group.category}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="border border-zinc-800/90 bg-[#090f12] px-2 py-1 text-[11px] font-mono text-zinc-400"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Left Rail Footer */}
            <footer className="pt-4 text-[11px] font-mono tracking-widest uppercase text-zinc-600">
              Joseph • 2026
            </footer>
          </aside>

          {/* RIGHT CANVAS: Projects & Animated Horizontal Certificates */}
          <div className="lg:col-span-8 space-y-24">
            
            {/* Section 01: Featured Projects */}
            <section id="projects" className="space-y-8">
              <div className="flex items-center gap-4">
                <span className="text-xs font-mono text-teal-400">01</span>
                <h2 className="text-sm font-serif tracking-[0.25em] uppercase text-[#c5a059]">
                  Selected Projects
                </h2>
                <div className="h-px flex-1 bg-zinc-800/80" />
              </div>

              <div className="space-y-8">
                {PROJECTS.map((project) => (
                  <article
                    key={project.title}
                    className="group relative border border-zinc-800/80 hover:border-[#c5a059]/50 bg-[#090f12]/60 p-6 sm:p-8 space-y-5 transition-all duration-300"
                  >
                    {/* Minimalist Gilded Corner Ticks */}
                    <span className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-[#c5a059]/50 group-hover:border-[#c5a059] transition-colors" />
                    <span className="pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-[#c5a059]/50 group-hover:border-[#c5a059] transition-colors" />

                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tracking-widest uppercase">
                        <span className="text-teal-400/90">{project.category}</span>
                        <span className="text-zinc-500">{project.role}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-serif font-medium text-[#f3efe6] group-hover:text-teal-200 transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-sm text-zinc-400 leading-relaxed pt-1">
                        {project.description}
                      </p>
                    </div>

                    {/* Architecture Detail */}
                    <div className="border-l border-teal-500/40 pl-4 py-0.5 text-xs text-zinc-400/90 leading-relaxed">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-teal-400/80 block mb-1">
                        System Architecture
                      </span>
                      {project.architecture}
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-zinc-800 bg-[#060a0c] px-2.5 py-1 text-[11px] font-mono text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Section 02: Certificates (Horizontal Scroll Carousel) */}
            <section id="certificates" className="space-y-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 flex-1">
                  <span className="text-xs font-mono text-teal-400">02</span>
                  <h2 className="text-sm font-serif tracking-[0.25em] uppercase text-[#c5a059]">
                    Certificates
                  </h2>
                  <div className="h-px flex-1 bg-zinc-800/80" />
                </div>

                {/* Scroll Controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleScroll("left")}
                    aria-label="Scroll left"
                    className="border border-zinc-800 hover:border-[#c5a059]/60 bg-[#090f12] px-3 py-1 text-xs font-mono text-zinc-400 hover:text-[#c5a059] active:scale-95 transition cursor-pointer"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => handleScroll("right")}
                    aria-label="Scroll right"
                    className="border border-zinc-800 hover:border-[#c5a059]/60 bg-[#090f12] px-3 py-1 text-xs font-mono text-zinc-400 hover:text-[#c5a059] active:scale-95 transition cursor-pointer"
                  >
                    →
                  </button>
                </div>
              </div>

              {/* Horizontal Snap Track */}
              <div
                ref={scrollContainerRef}
                className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:thin] [scrollbar-color:#27272a_transparent]"
              >
                {CERTIFICATES.map((cert) => (
                  <div
                    key={cert.title}
                    onClick={() => setActiveCert(cert)}
                    className="group relative snap-start shrink-0 w-[85%] sm:w-[340px] border border-zinc-800/80 hover:border-[#c5a059]/60 bg-[#090f12]/70 p-4 flex flex-col justify-between space-y-4 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                  >
                    <div className="space-y-3">
                      {/* PDF Thumbnail Frame */}
                      <div className="overflow-hidden border border-zinc-800/80 bg-[#060a0c] aspect-[16/11] relative">
                        <iframe
                          src={`${cert.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                          title={cert.title}
                          className="h-full w-full pointer-events-none transition-transform duration-500 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
                        />
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-mono tracking-widest uppercase text-zinc-500">
                          <span>{cert.issuer}</span>
                          <span>{cert.date}</span>
                        </div>
                        <h3 className="font-serif text-base font-medium text-[#f3efe6] group-hover:text-teal-200 transition-colors">
                          {cert.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-zinc-800/70 pt-3 text-[11px] font-mono tracking-wider uppercase text-[#c5a059]/90 group-hover:text-[#c5a059]">
                      <span>View Document</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>
      </div>

      {/* Interactive PDF Viewer Modal */}
      {activeCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="relative w-full max-w-4xl border border-[#c5a059]/70 bg-[#090f12] p-5 sm:p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-teal-400 block">
                  {activeCert.issuer} • {activeCert.date}
                </span>
                <h3 className="font-serif text-lg font-medium text-[#f3efe6]">
                  {activeCert.title}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={activeCert.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-zinc-700 hover:border-teal-400/60 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-zinc-300 hover:text-teal-300 transition"
                >
                  Open in Tab ↗
                </a>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  className="border border-zinc-700 hover:border-[#c5a059] px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-zinc-300 hover:text-[#f3efe6] transition cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="h-[72vh] w-full border border-zinc-800 bg-[#060a0c]">
              <iframe
                src={activeCert.pdfUrl}
                title={activeCert.title}
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
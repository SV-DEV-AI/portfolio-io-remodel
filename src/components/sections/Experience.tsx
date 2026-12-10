"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Calendar, ChevronRight, MapPin, Sparkles, BrainCircuit, Globe, Layers } from "lucide-react";

interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  duration: string;
  location: string;
  domain: string;
  isCurrent?: boolean;
  icon: React.ReactNode;
  highlights: string[];
  tags: string[];
  impactMetric: string;
}

const experiences: ExperienceItem[] = [
  {
    id: "itc",
    company: "ITC Limited",
    role: "Trade Marketing & Distribution Intern",
    period: "Dec 2026 – Present",
    duration: "Current",
    location: "Kolkata, West Bengal, India",
    domain: "AI Analytics & Data Automation",
    isCurrent: true,
    icon: <Sparkles className="w-5 h-5" />,
    impactMetric: "Automated KPI Scoring & Excel Pipelines",
    highlights: [
      "Engineering an automated AI-driven KPI scoring and analytics model for the Trade Marketing & Distribution (TM&D) team to evaluate retail execution and sales performance across key distribution metrics.",
      "Designing structured, management-ready Excel reporting pipelines to automate data processing, surface actionable field insights, and accelerate decision-making for senior stakeholders.",
      "Collaborating with cross-functional distribution teams at the Kolkata head office to translate business rules into scalable analytical workflows."
    ],
    tags: ["AI Analytics", "KPI Scoring", "Data Pipelines", "Excel Automation", "Business Rules"]
  },
  {
    id: "beeskilled",
    company: "BeeSkilled",
    role: "Machine Learning & AI Intern",
    period: "Oct 2026 – Nov 2026",
    duration: "2 months (6-week intensive)",
    location: "Remote",
    domain: "Machine Learning & Predictive AI",
    icon: <BrainCircuit className="w-5 h-5" />,
    impactMetric: "End-to-End Supervised & Unsupervised ML",
    highlights: [
      "Completed a 6-week intensive internship focused on designing, training, and evaluating supervised and unsupervised Machine Learning models.",
      "Built end-to-end AI workflows covering data preprocessing, feature engineering, and model optimization using Python.",
      "Applied core AI concepts to solve real-world predictive analytics problems under industry mentorship."
    ],
    tags: ["Python", "Supervised ML", "Unsupervised ML", "Feature Engineering", "Predictive Analytics"]
  },
  {
    id: "shineora",
    company: "Shineora Arts and Jewels Pvt Ltd",
    role: "Web Development Intern",
    period: "Aug 2025 – Dec 2025",
    duration: "5 months",
    location: "Lucknow, Uttar Pradesh, India",
    domain: "Full-Stack E-Commerce",
    icon: <Globe className="w-5 h-5" />,
    impactMetric: "Production Storefront (shineora.in)",
    highlights: [
      "Developed, styled, and deployed the full-stack e-commerce web platform for Shineora (shineora.in), handling frontend responsiveness, storefront setup, and backend product management.",
      "Configured catalog workflows, order handling, and customer-facing policies to support live online retail operations.",
      "Optimized frontend performance, SEO, and mobile responsiveness to deliver sub-second page loads for real users."
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase", "E-Commerce", "SEO"]
  }
];

export default function Experience() {
  const [selectedId, setSelectedId] = useState<string>(experiences[0].id);
  const [viewAll, setViewAll] = useState(false);

  const activeExp = experiences.find((e) => e.id === selectedId) ?? experiences[0];

  return (
    <section className="w-full bg-background text-foreground py-24 md:py-32 relative overflow-hidden border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-primary font-mono tracking-widest text-xs uppercase mb-4 block">
              Professional Background
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Experience
            </h2>
            <p className="text-muted-foreground text-lg font-light max-w-xl">
              From shipping production e-commerce to engineering AI-driven KPI models and ML workflows.
            </p>
          </div>

          <button
            onClick={() => setViewAll(!viewAll)}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-surface hover:border-primary/50 text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-white transition-colors"
          >
            <Layers className="w-3.5 h-3.5 text-primary" />
            {viewAll ? "Interactive Console" : "View All Roles"}
          </button>
        </div>

        {!viewAll ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Interactive Role Selector Rail */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {experiences.map((exp) => {
                const isSelected = exp.id === selectedId;
                return (
                  <button
                    key={exp.id}
                    onClick={() => setSelectedId(exp.id)}
                    className={`relative text-left p-5 rounded-2xl border transition-all duration-300 group ${
                      isSelected
                        ? "bg-surface border-primary/40 shadow-[0_0_30px_rgba(212,175,55,0.08)]"
                        : "bg-surface/40 border-white/5 hover:border-white/15 hover:bg-surface/70"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2.5 rounded-xl transition-colors ${
                            isSelected
                              ? "bg-primary/15 text-primary"
                              : "bg-white/5 text-muted-foreground group-hover:text-white"
                          }`}
                        >
                          {exp.icon}
                        </div>
                        <div>
                          <h3 className={`font-semibold tracking-tight transition-colors ${isSelected ? "text-white" : "text-white/80"}`}>
                            {exp.company}
                          </h3>
                          <p className="text-xs text-muted-foreground font-light">{exp.role}</p>
                        </div>
                      </div>
                      {exp.isCurrent && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-status-success/10 border border-status-success/30 text-[10px] font-mono uppercase tracking-wider text-status-success shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-status-success animate-pulse" />
                          Active
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground/80 mt-3 pt-3 border-t border-white/5">
                      <span>{exp.period}</span>
                      <span className={isSelected ? "text-primary" : "opacity-60"}>{exp.duration}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Experience Detail Stage */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExp.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="bg-surface border border-white/10 p-7 md:p-10 rounded-3xl relative overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)]"
                >
                  <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6 relative z-10">
                    <span className="text-xs font-mono uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {activeExp.domain}
                    </span>
                    <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                      <MapPin className="w-3.5 h-3.5 text-primary/70" />
                      <span>{activeExp.location}</span>
                    </div>
                  </div>

                  <div className="mb-6 relative z-10">
                    <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-1">
                      {activeExp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-muted-foreground">
                      <span className="text-lg font-light text-white/80">{activeExp.company}</span>
                      <span className="text-white/20">•</span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider">
                        <Calendar className="w-3.5 h-3.5" />
                        {activeExp.period}
                      </span>
                    </div>
                  </div>

                  <div className="mb-6 px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center gap-3 relative z-10">
                    <Briefcase className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-xs font-mono uppercase tracking-wider text-white/90">
                      Key Focus: <span className="text-primary">{activeExp.impactMetric}</span>
                    </span>
                  </div>

                  <div className="space-y-4 mb-8 relative z-10">
                    {activeExp.highlights.map((task, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className="flex items-start gap-3"
                      >
                        <ChevronRight className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-white/80 font-light leading-relaxed text-sm md:text-base">
                          {task}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5 relative z-10">
                    {activeExp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="bg-surface border border-white/10 p-7 md:p-10 rounded-3xl relative overflow-hidden"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-2xl font-semibold text-white tracking-tight">{exp.role}</h3>
                      {exp.isCurrent && (
                        <span className="px-2.5 py-0.5 rounded-full bg-status-success/10 border border-status-success/30 text-[10px] font-mono uppercase text-status-success">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground font-light">
                      {exp.company} • {exp.location}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground font-mono text-xs uppercase tracking-widest bg-white/5 px-4 py-2 rounded-full self-start">
                    <Calendar className="w-4 h-4" />
                    <span>{exp.period}</span>
                  </div>
                </div>
                <div className="space-y-3 mb-5">
                  {exp.highlights.map((task, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <ChevronRight className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-white/80 font-light leading-relaxed text-sm md:text-base">{task}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/75">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, BookOpen, Calendar, MapPin, Sparkles } from "lucide-react";

interface EducationStage {
  id: string;
  institution: string;
  shortName: string;
  degree: string;
  period: string;
  location: string;
  status: string;
  progress: number;
  focusAreas: string[];
  summary: string;
}

const educationStages: EducationStage[] = [
  {
    id: "srm",
    institution: "SRM Institute of Science & Technology",
    shortName: "SRMIST",
    degree: "Bachelor of Technology (B.Tech), Computer Engineering",
    period: "July 2024 – May 2028",
    location: "Chennai / Delhi NCR",
    status: "3rd Year • Active",
    progress: 100,
    focusAreas: [
      "Artificial Intelligence & ML",
      "Database Engineering & Indexing",
      "Systems Design",
      "Cloud Architecture (AWS)",
      "Data Structures & Algorithms"
    ],
    summary:
      "Pursuing B.Tech in Computer Science & Engineering while shipping production full-stack platforms, AI automation workflows, and enterprise analytics models."
  },
  {
    id: "cms-12",
    institution: "City Montessori School",
    shortName: "CMS (Class XII)",
    degree: "Class XII (ISC) – Science (PCM with Computer Science)",
    period: "April 2022 – May 2023",
    location: "Lucknow, India",
    status: "Completed",
    progress: 66,
    focusAreas: ["Physics", "Chemistry", "Mathematics", "Computer Science (Java)"],
    summary:
      "Built strong analytical and object-oriented programming foundations in Java and algorithmic problem solving during senior secondary studies."
  },
  {
    id: "cms-10",
    institution: "City Montessori School, Lucknow",
    shortName: "CMS (Class X)",
    degree: "Class X (ICSE)",
    period: "November 2009 – July 2022",
    location: "Lucknow, India",
    status: "Completed",
    progress: 33,
    focusAreas: ["Foundational Computing", "Mathematics", "Science"],
    summary:
      "Developed early curiosity for technology, logic puzzles, and structured problem solving."
  }
];

export default function Education() {
  const [activeId, setActiveId] = useState<string>(educationStages[0].id);
  const current = educationStages.find((e) => e.id === activeId) ?? educationStages[0];

  return (
    <section className="w-full bg-background text-foreground py-24 md:py-32 relative overflow-hidden border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-14">
          <span className="text-primary font-mono tracking-widest text-xs uppercase mb-4 block">
            Academic Foundation
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Education
          </h2>
          <p className="text-muted-foreground text-lg font-light max-w-2xl mx-auto">
            Click through the milestones from foundational schooling in Lucknow to Computer Engineering at SRMIST.
          </p>
        </div>

        {/* Interactive Milestone Stepper */}
        <div className="mb-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            {educationStages.map((stage, idx) => {
              const isSelected = stage.id === activeId;
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveId(stage.id)}
                  className={`p-4 rounded-2xl border text-left transition-all duration-300 ${
                    isSelected
                      ? "bg-surface border-primary/50 shadow-[0_0_25px_rgba(212,175,55,0.1)]"
                      : "bg-surface/40 border-white/5 hover:border-white/15"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-primary">
                      0{idx + 1} • {stage.status}
                    </span>
                    <GraduationCap
                      className={`w-4 h-4 ${isSelected ? "text-primary" : "text-muted-foreground"}`}
                    />
                  </div>
                  <div className={`font-semibold text-sm ${isSelected ? "text-white" : "text-white/75"}`}>
                    {stage.shortName}
                  </div>
                  <div className="text-[11px] font-mono text-muted-foreground mt-0.5">
                    {stage.period}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Animated Progress Track */}
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary/60 via-primary to-accent-blue"
              animate={{ width: `${current.progress}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Active Education Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="bg-surface border border-white/10 p-8 md:p-10 rounded-3xl relative overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.4)]"
          >
            <div className="absolute -right-12 -top-12 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6 relative z-10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{current.status}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-1">
                  {current.institution}
                </h3>
                <p className="text-base md:text-lg text-white/80 font-light">{current.degree}</p>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-2 text-xs font-mono text-muted-foreground shrink-0">
                <span className="inline-flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  {current.period}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2">
                  <MapPin className="w-3.5 h-3.5 text-primary/70" />
                  {current.location}
                </span>
              </div>
            </div>

            <p className="text-muted-foreground font-light leading-relaxed mb-6 relative z-10">
              {current.summary}
            </p>

            <div className="pt-5 border-t border-white/5 relative z-10">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-muted-foreground mb-3">
                <BookOpen className="w-3.5 h-3.5 text-primary" />
                <span>Core Focus &amp; Coursework</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {current.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1.5 rounded-full text-xs bg-white/5 border border-white/10 text-white/85"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

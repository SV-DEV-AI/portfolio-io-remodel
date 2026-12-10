"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Cloud, Cpu, Database, Gamepad2, Globe, Trophy } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";

type CredentialCategory = "All" | "AI & Cloud" | "Systems & DB" | "Web & Design";

interface CredentialItem {
  category: Exclude<CredentialCategory, "All">;
  badge: string;
  title: string;
  issuer: string;
  date: string;
  icon: React.ReactNode;
  skillsGained: string[];
}

const allCredentials: CredentialItem[] = [
  {
    category: "AI & Cloud",
    badge: "AI",
    title: "Generative AI: Prompt Engineering Basics",
    issuer: "IBM",
    date: "2024",
    icon: <Cpu className="w-7 h-7 text-accent-blue" />,
    skillsGained: ["Prompt Design", "LLM Context Windows", "AI Workflows"]
  },
  {
    category: "AI & Cloud",
    badge: "Cloud",
    title: "Getting Started with Data Analytics on AWS",
    issuer: "AWS",
    date: "2023",
    icon: <Cloud className="w-7 h-7 text-accent-amber" />,
    skillsGained: ["Data Pipelines", "Cloud Architecture", "AWS Services"]
  },
  {
    category: "Systems & DB",
    badge: "Database",
    title: "Fundamentals of Database Engineering",
    issuer: "Engineering Track",
    date: "Verified",
    icon: <Database className="w-7 h-7 text-primary" />,
    skillsGained: ["Database Indexing", "Query Optimization", "ACID & Storage"]
  },
  {
    category: "Systems & DB",
    badge: "Networking",
    title: "Introduction to Networking",
    issuer: "NVIDIA",
    date: "2023",
    icon: <NetworkIcon className="w-7 h-7 text-status-success" />,
    skillsGained: ["Network Topology", "Protocols", "Edge Computing"]
  },
  {
    category: "Web & Design",
    badge: "Game Design",
    title: "Introduction to Game Design",
    issuer: "Verified Credential",
    date: "Credential",
    icon: <Gamepad2 className="w-7 h-7 text-accent-purple" />,
    skillsGained: ["Core Loops", "Systems Thinking", "Player UX"]
  },
  {
    category: "Web & Design",
    badge: "Web",
    title: "Build a Full Website using WordPress",
    issuer: "Web Track",
    date: "Credential",
    icon: <Globe className="w-7 h-7 text-accent-blue" />,
    skillsGained: ["CMS Architecture", "Site Deployment", "Responsive Themes"]
  },
  {
    category: "Web & Design",
    badge: "Web",
    title: "Build a free website with WordPress",
    issuer: "Web Track",
    date: "Credential",
    icon: <Award className="w-7 h-7 text-status-success" />,
    skillsGained: ["No-Code Prototyping", "Web Publishing", "Content Modeling"]
  }
];

const categories: CredentialCategory[] = ["All", "AI & Cloud", "Systems & DB", "Web & Design"];

function NetworkIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="16" y="16" width="6" height="6" rx="1" />
      <rect x="2" y="16" width="6" height="6" rx="1" />
      <rect x="9" y="2" width="6" height="6" rx="1" />
      <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
      <path d="M12 12V8" />
    </svg>
  );
}

export default function Certifications() {
  const [activeCategory, setActiveCategory] = useState<CredentialCategory>("All");

  const filtered =
    activeCategory === "All"
      ? allCredentials
      : allCredentials.filter((c) => c.category === activeCategory);

  return (
    <section className="w-full bg-background text-foreground py-24 md:py-32 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Sticky Left Column + Honors Spotlight */}
          <div className="lg:w-1/3">
            <div className="lg:sticky lg:top-28 space-y-8">
              <div>
                <span className="text-primary font-mono tracking-widest text-xs uppercase mb-4 block">
                  Verified Credentials &amp; Honors
                </span>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-5">
                  Continuous<br />Learning.
                </h2>
                <p className="text-muted-foreground text-base md:text-lg font-light leading-relaxed">
                  7 industry credentials across AI, AWS Data Analytics, Database Engineering, Networking, and Web Systems.
                </p>
              </div>

              {/* Honors & Awards Spotlight Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-6 rounded-3xl bg-gradient-to-br from-primary/15 via-surface to-surface border border-primary/30 relative overflow-hidden"
              >
                <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/15 rounded-full blur-2xl pointer-events-none" />
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-primary/20 text-primary">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-primary">
                    Honors &amp; Awards
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white leading-snug mb-1">
                  Destination Dr. Reddy&apos;s 3.0
                </h3>
                <p className="text-xs font-mono text-white/70 uppercase tracking-wider mb-2">
                  Participant • Engineering Track
                </p>
                <p className="text-xs text-muted-foreground font-light leading-relaxed">
                  Selected participant in the national engineering innovation challenge focused on real-world industrial problem solving.
                </p>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Filterable Grid */}
          <div className="lg:w-2/3">
            {/* Interactive Filter Bar */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`relative px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-colors ${
                      isActive
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:text-white bg-surface border border-white/10"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="certFilterPill"
                        transition={{ type: "spring", stiffness: 350, damping: 28 }}
                        className="absolute inset-0 bg-primary rounded-full -z-0"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <AnimatePresence mode="popLayout">
                {filtered.map((cred) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    key={cred.title + cred.issuer}
                  >
                    <TiltCard className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background bg-surface p-7 rounded-3xl border border-white/5 hover:border-white/20 transition-all duration-500 group relative overflow-hidden flex flex-col h-[270px] w-full block">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-500" />

                      <div className="flex justify-between items-start mb-auto">
                        <div className="p-3 bg-white/5 rounded-2xl">{cred.icon}</div>
                        <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full">
                          {cred.badge}
                        </span>
                      </div>

                      <div className="relative mt-auto pt-6">
                        <div className="transform md:group-hover:-translate-y-[4.5rem] transition-transform duration-500 ease-out">
                          <span className="text-primary text-xs font-mono uppercase tracking-widest block mb-2">
                            {cred.issuer} • {cred.date}
                          </span>
                          <h4 className="text-lg md:text-xl font-medium text-white leading-snug">
                            {cred.title}
                          </h4>
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 opacity-100 md:opacity-0 group-hover:opacity-100 translate-y-0 md:translate-y-4 group-hover:translate-y-0 transition-all duration-500 ease-out delay-100">
                          <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2">
                            {cred.skillsGained.map((s) => (
                              <span
                                key={s}
                                className="text-[10px] bg-white/10 text-white/80 px-2 py-1 rounded tracking-wide"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

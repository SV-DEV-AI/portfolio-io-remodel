import Hero from "@/components/sections/Hero";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import StoryTimeline from "@/components/sections/StoryTimeline";
import CaseStudyMorphedStudios from "@/components/sections/CaseStudyMorphedStudios";
import CaseStudyShineora from "@/components/sections/CaseStudyShineora";
import CaseStudyElize from "@/components/sections/CaseStudyElize";
import SkillsInteractive from "@/components/sections/SkillsInteractive";
import PerspectiveChoice from "@/components/sections/PerspectiveChoice";
import Certifications from "@/components/sections/Certifications";
import LeetCodeExperience from "@/components/sections/LeetCodeExperience";
import CurrentlyBuilding from "@/components/sections/CurrentlyBuilding";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start overflow-clip">
      <Hero />
      <Experience />
      <Education />
      <StoryTimeline />
      <CaseStudyMorphedStudios />
      <CaseStudyShineora />
      <CaseStudyElize />
      <SkillsInteractive />
      <PerspectiveChoice />
      <Certifications />
      <LeetCodeExperience />
      <CurrentlyBuilding />
      <Contact />
    </main>
  );
}

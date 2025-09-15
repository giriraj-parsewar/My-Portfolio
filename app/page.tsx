import { HeroSection } from "@/components/hero-section"
import { BlogsCarousel } from "@/components/blogs-carousel"
import { SkillsSection } from "@/components/skills-section"
import { TimelineSection } from "@/components/timeline-section"
import { ProjectsShowcase } from "@/components/projects-showcase"
import { InterestsSection } from "@/components/interests-section"
import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <BlogsCarousel />
      <SkillsSection />
      <TimelineSection />
      <ProjectsShowcase />
      <InterestsSection />
      <AboutSection />
      <Footer />
    </main>
  )
}

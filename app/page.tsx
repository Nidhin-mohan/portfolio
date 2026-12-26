import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import Hero from "@/components/Hero"
import ProjectsSection from "@/components/ProjectsSection"
import ExperienceSection from "@/components/ExperienceSection"
import AboutSection from "@/components/AboutSection"
import WritingSection from "@/components/WritingSection"
import ContactSection from "@/components/ContactSection"

export default function Home() {
  return (
    <div className="scanlines relative flex min-h-screen flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1 pt-12">
        <Hero />
        <ExperienceSection />
        <ProjectsSection />
        <WritingSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

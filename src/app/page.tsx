import { Navbar } from "./components/navbar"
import { HeroSection } from "./components/hero-section"
import { Features } from "./components/features"
import { Roadmap } from "./components/roadmap"
import { Faq } from "./components/faq"
import { TechStack } from "./components/tech-stack"
import { Footer } from "./components/footer"

const page = () => {
  return (
    <div className="relative">
      <div className="absolute top-0 left-0 w-full h-screen pointer-events-none">
        <div className="w-full h-full bg-gradient-to-br from-secondary/50 via-secondary/10 to-transparent blur-sm" />
      </div>
      <div className="relative z-10">
        <Navbar/>
        <HeroSection id="inicio"/>
        <div className="mx-auto max-w-7xl">
          <Features id="características"/>
          <Roadmap id="roadmap"/>
          <Faq id="dudas"/>
          <TechStack/>
        </div>
        <Footer/>
      </div>
    </div>
  )
}

export default page

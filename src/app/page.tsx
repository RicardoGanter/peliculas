import { HeroSection } from "@/app/components/hero-section"
import { RedirectButton } from "./components/redirectButton"

const page =() =>{
  return (
    <div className="flex flex-col">
      <header className="flex justify-between items-center p-6">
        <h1 className="text-3xl font-bold text-primary">MoviePlatform</h1>
      </header>
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="container mx-auto py-16"> 
          <HeroSection /> 
          <RedirectButton/>
        </div>
      </main>
    </div>
  )
}

export default page
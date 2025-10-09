import { Features } from './features'
import { Personalization } from './personalization'
import { Roadmap } from './roadmap'
import { Faq } from './faq'
import { TechStack } from './tech-stack'

export const Sections = () => {
  return (
    <>
      <Features />
      <section id="desafíos">
        <Personalization />
      </section>
      <Roadmap />
      <Faq />
      <TechStack />
    </>
  )
}
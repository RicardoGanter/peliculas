'use client'

import dynamic from 'next/dynamic'
import { useInView } from 'react-intersection-observer'

const Features = dynamic(() => import('./features').then((mod) => ({ default: mod.Features })), { ssr: true })
const PersonalizationLazy = dynamic(() => import('./personalization').then((mod) => ({ default: mod.Personalization })), { ssr: false })
const RoadmapLazy = dynamic(() => import('./roadmap').then((mod) => ({ default: mod.Roadmap })), { ssr: false })
const Faq = dynamic(() => import('./faq').then((mod) => ({ default: mod.Faq })), { ssr: true })
const TechStack = dynamic(() => import('./tech-stack').then((mod) => ({ default: mod.TechStack })), { ssr: true })

export const Sections = () => {
  const { ref: personalizationRef, inView: personalizationInView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const { ref: roadmapRef, inView: roadmapInView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <>
      <Features />
      <section id="desafíos">
        <div ref={personalizationRef}>
          {personalizationInView && <PersonalizationLazy />}
        </div>
      </section>
      <div ref={roadmapRef}>
        {roadmapInView && <RoadmapLazy />}
      </div>
      <Faq />
      <TechStack />
    </>
  )
}
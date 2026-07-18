import { Header } from '@/components/sections/header'
import { Hero } from '@/components/sections/hero'
import { TrustBar } from '@/components/sections/trust-bar'
import { ProblemSolution } from '@/components/sections/problem-solution'
import { Services } from '@/components/sections/services'
import { Approach } from '@/components/sections/approach'
import { Impact } from '@/components/sections/impact'
import { SdgGrid } from '@/components/sections/sdg-grid'
import { Advantages } from '@/components/sections/advantages'
import { TargetClients } from '@/components/sections/target-clients'
import { Stats } from '@/components/sections/stats'
import { Team } from '@/components/sections/team'
import { About } from '@/components/sections/about'
import { ContactCta } from '@/components/sections/contact-cta'
import { Footer } from '@/components/sections/footer'

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <ProblemSolution />
        <Services />
        <Approach />
        <Impact />
        <SdgGrid />
        <Advantages />
        <TargetClients />
        <Stats />
        <Team />
        <About />
        <ContactCta />
      </main>
      <Footer />
    </>
  )
}

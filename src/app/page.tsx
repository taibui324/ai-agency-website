import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Statistics from '@/components/Statistics'
import Services from '@/components/Services'
import Benefits from '@/components/Benefits'
import Examples from '@/components/Examples'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation />
      <Hero />
      <Statistics />
      <Services />
      <Benefits />
      <Examples />
      <Contact />
    </main>
  );
}
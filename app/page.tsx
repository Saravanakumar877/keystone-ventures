"use client"
import Header from "@/components/header"
import Hero from "@/components/hero"
import PropertiesShowcase from "@/components/properties-showcase"
import PrimeAreas from "@/components/prime-areas"
import AboutUs from "@/components/about-us"
import VisionMissionValues from "@/components/vision-mission-values"
import NewsSection from "@/components/news-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="w-full bg-white">
      <Header />
      <Hero />
      <PropertiesShowcase />
      <PrimeAreas />
      <AboutUs />
      <VisionMissionValues />
      <NewsSection />
      <Footer />
    </main>
  )
}

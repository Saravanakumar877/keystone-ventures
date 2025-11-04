"use client"

import { useState, useEffect } from "react"

const slides = [
  {
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&h=600&fit=crop",
    title: "Creating Next-Generation",
    subtitle: "Life Spaces",
    description: "Prime location with excellent amenities makes every Keystone property stand out",
  },
  {
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=600&fit=crop",
    title: "Invest Now,",
    subtitle: "For a Secure Future",
    description: "Plots curated by our team of real estate gurus ensure maximum ROI for you.",
  },
  {
    image: "https://images.unsplash.com/photo-1555636222-cff2045dd1f7?w=1200&h=600&fit=crop",
    title: "Have No Worries!",
    subtitle: "All Properties are Government Approved!",
    description: "Every property is vetted and verified by our team before listing.",
  },
  {
    image: "https://images.unsplash.com/photo-1570129477492-45a003537e1f?w=1200&h=600&fit=crop",
    title: "Luxury Living",
    subtitle: "Redefined",
    description: "Experience premium lifestyle with world-class amenities and prime locations.",
  },
  {
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=600&fit=crop",
    title: "Modern Design",
    subtitle: "Meets Comfort",
    description: "Contemporary homes built with cutting-edge architecture and sustainable materials.",
  },
]

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.src = slides[currentSlide].image
    img.onload = () => setIsLoading(false)
  }, [currentSlide])

  useEffect(() => {
    if (!isAutoPlay) return
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [isAutoPlay])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setIsAutoPlay(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlay(false)
  }

  return (
    <section id="home" className="relative w-full overflow-hidden">
      <div className="relative w-full h-screen bg-black">
        {/* Background Image with smooth transition */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out"
          style={{
            backgroundImage: `url('${slides[currentSlide].image}')`,
            opacity: isLoading ? 0.5 : 1,
          }}
        >
          {/* Dark Overlay for text readability */}
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="absolute inset-0 flex items-center justify-start pl-8 md:pl-16">
          <div className="max-w-xl">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-3">{slides[currentSlide].title}</h2>
            <h3 className="font-sans font-bold text-2xl md:text-3xl text-secondary mb-4">
              {slides[currentSlide].subtitle}
            </h3>
            <p className="text-white/90 text-lg mb-6 leading-relaxed">{slides[currentSlide].description}</p>
            <button className="bg-secondary hover:bg-yellow-500 text-black px-8 py-3 rounded-full font-semibold transition-all">
              Explore Properties
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentSlide(index)
                setIsAutoPlay(false)
              }}
              className={`transition-all duration-300 ${
                index === currentSlide ? "bg-secondary w-8 h-2" : "bg-white/50 w-2 h-2 hover:bg-white/70"
              } rounded-full`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

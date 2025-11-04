"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

const properties = [
  {
    id: 1,
    title: "ECR - Prime Location",
    location: "Plots for sale in ECR",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop",
    button: "Know More",
  },
  {
    id: 2,
    title: "OMR - New Development",
    location: "Near OMR new town",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop",
    button: "Know More",
  },
  {
    id: 3,
    title: "GST Road - Premium Plots",
    location: "Plots for sale in GST Road",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&h=300&fit=crop",
    button: "Know More",
  },
  {
    id: 4,
    title: "Tirunelveli - Expansion",
    location: "New residential layouts",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop",
    button: "Know More",
  },
]

export default function PropertiesShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % properties.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + properties.length) % properties.length)
  }

  const visibleCount = 3
  const getVisibleProperties = () => {
    const visible = []
    for (let i = 0; i < visibleCount; i++) {
      visible.push(properties[(currentIndex + i) % properties.length])
    }
    return visible
  }

  return (
    <section className="py-20 px-4 md:px-8 bg-blue-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            <span className="text-center block">Keystone Ventures</span>
            <span className="text-center block text-secondary">Properties & Plots</span>
          </h2>
          <div className="flex items-center gap-4 mt-6">
            <div className="flex-1 max-w-xs">
              <p className="text-gray-700 text-base leading-relaxed">
                With plots located in prime areas across Chennai, we have the perfect property for all buyers.
              </p>
            </div>
            <div className="flex-1">
              <p className="text-gray-700 text-sm leading-relaxed">
                Plots and properties by Keystone Ventures are strategically located and ensure you have the greatest of
                ease in living. We offer government-approved commercial and residential plots in some of Chennai's most
                loved localities. Every property undergoes a multi-point check by our team.
              </p>
            </div>
          </div>
        </div>

        {/* Properties Grid with smooth transitions */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 transition-all duration-500">
            {getVisibleProperties().map((property) => (
              <div key={property.id} className="group">
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <img
                    src={property.image || "/placeholder.svg"}
                    alt={property.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop"
                    }}
                  />
                </div>
                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-200">
                  <h3 className="font-serif text-lg font-bold text-foreground mb-1">{property.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{property.location}</p>
                  <button className="inline-block text-primary font-semibold text-sm hover:underline">
                    {property.button} →
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center gap-4">
            <button
              onClick={prevSlide}
              className="bg-secondary hover:bg-yellow-500 text-black p-2 rounded-full transition-all"
              aria-label="Previous"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="bg-secondary hover:bg-yellow-500 text-black p-2 rounded-full transition-all"
              aria-label="Next"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

const newsArticles = [
  {
    id: 1,
    title: "Benefits of investing in property in Chennai",
    date: "Oct 28 2024",
    excerpt:
      "In recent times, Chennai has become a hot bed for real estate investment. With the numerous advantages the city has to offer, it is a good idea for property investors to consider the city for investment.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    title: "Best City to Buy plot",
    date: "Oct 29 2024",
    excerpt:
      "Chennai is an investment-friendly destination with excellent infrastructure development. The real estate sector in Chennai is growing rapidly, offering great opportunities for investors.",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    title: "How to maximize your real estate returns",
    date: "Oct 30 2024",
    excerpt:
      "Maximizing returns in real estate requires strategic planning and market knowledge. Understanding the right locations and timing is crucial for success.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop",
  },
]

export default function NewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % newsArticles.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + newsArticles.length) % newsArticles.length)
  }

  const visibleCount = 2
  const getVisibleArticles = () => {
    const visible = []
    for (let i = 0; i < visibleCount; i++) {
      visible.push(newsArticles[(currentIndex + i) % newsArticles.length])
    }
    return visible
  }

  return (
    <section className="py-20 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="font-sans text-4xl md:text-5xl font-bold text-foreground mb-2 border-b-2 border-foreground pb-4">
          Keystone Ventures Recent News & Updates
        </h2>

        {/* Articles Grid with smooth transitions */}
        <div className="grid md:grid-cols-2 gap-8 mt-12 transition-all duration-500">
          {getVisibleArticles().map((article) => (
            <div key={article.id} className="flex gap-6">
              {/* Image with smooth transitions */}
              <div className="w-32 h-32 flex-shrink-0">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-full object-cover rounded-lg transition-transform duration-500 hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop"
                  }}
                />
              </div>

              <div className="flex-1 bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-lg">
                <h3 className="font-serif text-lg font-bold text-foreground mb-2">{article.title}</h3>
                <p className="text-gray-600 text-sm mb-2">Posted On - {article.date}</p>
                <p className="text-gray-700 text-sm leading-relaxed">{article.excerpt}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center gap-4 mt-12">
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
    </section>
  )
}

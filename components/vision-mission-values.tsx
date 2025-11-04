"use client"

import { useEffect, useRef, useState } from "react"

export default function VisionMissionValues() {
  const [visibleCards, setVisibleCards] = useState<boolean[]>([false, false, false, false])
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const observers: IntersectionObserver[] = []

  useEffect(() => {
    const createObservers = () => {
      cardsRef.current.forEach((ref, index) => {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setVisibleCards((prev) => {
                const newState = [...prev]
                newState[index] = true
                return newState
              })
              observer.unobserve(entry.target)
            }
          },
          { threshold: 0.2 },
        )
        observers.push(observer)
        if (ref) observer.observe(ref)
      })
    }

    createObservers()

    return () => {
      observers.forEach((observer) => observer.disconnect())
    }
  }, [])

  return (
    <section id="vision-mission-values" className="py-20 px-4 md:px-8 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Our Foundation</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Guiding principles that define Keystone Ventures</p>
          <div className="w-20 h-1 bg-secondary mx-auto mt-6" />
        </div>

        <div className="space-y-8">
          {/* Vision Card */}
          <div
            ref={(el) => {
              cardsRef.current[0] = el
            }}
            className={`transition-all duration-1000 transform ${
              visibleCards[0] ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
            }`}
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-12">
                <h3 className="font-serif text-3xl font-bold text-primary mb-6">Our Vision</h3>
                <p className="text-lg leading-relaxed text-gray-800">
                  To be a trusted leader in real estate, creating premium developments that deliver lasting value and
                  growth.
                </p>
              </div>
              <div className="h-80 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500&h=500&fit=crop"
                  alt="Vision"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Mission Card */}
          <div
            ref={(el) => {
              cardsRef.current[1] = el
            }}
            className={`transition-all duration-1000 transform ${
              visibleCards[1] ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
            }`}
            style={{ transitionDelay: `200ms` }}
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="h-80 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=500&fit=crop"
                  alt="Mission"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl p-12">
                <h3 className="font-serif text-3xl font-bold text-secondary mb-6">Our Mission</h3>
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <span className="text-secondary font-bold text-xl">•</span>
                    <span className="text-lg text-gray-800">Develop quality layouts that align with market needs</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-secondary font-bold text-xl">•</span>
                    <span className="text-lg text-gray-800">Ensure trust, transparency, and timely execution</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-secondary font-bold text-xl">•</span>
                    <span className="text-lg text-gray-800">
                      Build strong networks with clients, investors, and NRIs
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-secondary font-bold text-xl">•</span>
                    <span className="text-lg text-gray-800">
                      Deliver developments that bring appreciation and satisfaction
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Core Values - Split into two columns */}
          <div
            ref={(el) => {
              cardsRef.current[2] = el
            }}
            className={`transition-all duration-1000 transform ${
              visibleCards[2] ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
            }`}
            style={{ transitionDelay: `400ms` }}
          >
            <h3 className="font-serif text-3xl font-bold mb-8 text-foreground">Core Values</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Trust & Excellence */}
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <h4 className="font-serif text-2xl font-bold text-accent mb-4">Trust</h4>
                <p className="text-lg leading-relaxed text-gray-800">
                  Building relationships on honesty and reliability
                </p>
              </div>

              {/* Excellence */}
              <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <h4 className="font-serif text-2xl font-bold text-primary mb-4">Excellence</h4>
                <p className="text-lg leading-relaxed text-gray-800">
                  Striving for precision and quality in every project
                </p>
              </div>

              {/* Innovation */}
              <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <h4 className="font-serif text-2xl font-bold text-secondary mb-4">Innovation</h4>
                <p className="text-lg leading-relaxed text-gray-800">
                  Adapting to market trends with forward-thinking solutions
                </p>
              </div>

              {/* Customer Focus */}
              <div className="bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <h4 className="font-serif text-2xl font-bold text-primary mb-4">Customer Focus</h4>
                <p className="text-lg leading-relaxed text-gray-800">
                  Ensuring value, growth, and satisfaction for every client
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"

export default function AboutUs() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`py-20 px-4 md:px-8 bg-white transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">About Keystone Ventures</h2>
          <div className="w-20 h-1 bg-secondary mx-auto" />
        </div>

        {/* About Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div
            className={`transition-all duration-1000 transform ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"
            }`}
          >
            <h3 className="font-serif text-3xl font-bold text-primary mb-6">Mr. Mohamed Nowfel</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Founder & CEO of Keystone Ventures, Mr. Mohamed Nowfel is a distinguished real estate professional and
              veteran property developer with over three decades of industry expertise.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Starting his entrepreneurial journey at just 21, he has built an impeccable reputation for trust,
              transparency, and value-driven developments. A specialist in ECR, Chennai, he has successfully developed
              and marketed several residential layouts in prime locations.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              His projects are renowned for their precision, quality, and customer-focused approach, ensuring strong
              property appreciation and long-term satisfaction.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Backed by robust due diligence, efficient land banking and a deep understanding of regulatory frameworks,
              his ventures are known for superior planning standards, flawless title documentation and value optimized
              infrastructure.
            </p>
          </div>

          {/* Right Image */}
          <div
            className={`transition-all duration-1000 transform ${
              isVisible ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"
            }`}
          >
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl overflow-hidden shadow-xl h-96">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=600&fit=crop"
                alt="Mohamed Nowfel CEO"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 pt-12 border-t border-gray-200">
          <div className="text-center">
            <p className="font-serif text-3xl font-bold text-secondary mb-2">30+</p>
            <p className="text-gray-600">Years Experience</p>
          </div>
          <div className="text-center">
            <p className="font-serif text-3xl font-bold text-secondary mb-2">50+</p>
            <p className="text-gray-600">Projects Completed</p>
          </div>
          <div className="text-center">
            <p className="font-serif text-3xl font-bold text-secondary mb-2">10K+</p>
            <p className="text-gray-600">Satisfied Clients</p>
          </div>
        </div>
      </div>
    </section>
  )
}

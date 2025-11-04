"use client"

import { useEffect, useRef, useState } from "react"

export default function PrimeAreas() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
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
    <section ref={sectionRef} className="py-20 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-2">Projects Located in</h2>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-8">PRIME AREAS IN CHENNAI</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Your search for a prime location plot ends here! Every property is located in prominent areas that ensure
              safe living and maximum return on investment. Plots are available in ECR, OMR, GST Road, and many more key
              areas. Send us your details and our team will be glad to assist you!
            </p>
          </div>

          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
          >
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-8 md:p-12">
              <h4 className="font-serif text-3xl font-bold text-primary mb-4">Prime Locations</h4>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-3 items-start">
                  <span className="text-secondary font-bold mt-1">✓</span>
                  <span>ECR - Coastal Living with Modern Amenities</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-secondary font-bold mt-1">✓</span>
                  <span>OMR - Thriving Business District</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-secondary font-bold mt-1">✓</span>
                  <span>GST Road - Well-Connected Locality</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-secondary font-bold mt-1">✓</span>
                  <span>Tirunelveli - Emerging Growth Hub</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

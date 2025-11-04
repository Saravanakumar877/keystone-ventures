"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-primary">KEYSTONE</h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-foreground hover:text-primary transition-colors">
            Home
          </a>
          <a href="#about" className="text-foreground hover:text-primary transition-colors">
            About Us
          </a>
          <a href="#properties" className="text-foreground hover:text-primary transition-colors">
            Properties
          </a>
          <a href="#contact" className="text-foreground hover:text-primary transition-colors">
            Contact
          </a>
        </div>

        {/* CTA Button - Desktop */}
        <button className="hidden md:block bg-primary text-white px-6 py-2 rounded hover:bg-opacity-90 transition-all">
          Book a Visit
        </button>

        {/* Mobile Menu Button */}
        <button onClick={toggleMenu} className="md:hidden">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-200">
          <div className="px-4 py-4 space-y-4">
            <a href="#home" className="block text-foreground hover:text-primary">
              Home
            </a>
            <a href="#about" className="block text-foreground hover:text-primary">
              About Us
            </a>
            <a href="#properties" className="block text-foreground hover:text-primary">
              Properties
            </a>
            <a href="#contact" className="block text-foreground hover:text-primary">
              Contact
            </a>
            <button className="w-full bg-primary text-white py-2 rounded hover:bg-opacity-90 transition-all">
              Book a Visit
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

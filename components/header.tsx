"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed w-full top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-accent">PS4</div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <a href="#features" className="text-foreground hover:text-accent transition">
              Features
            </a>
            <a href="#games" className="text-foreground hover:text-accent transition">
              Games
            </a>
            <a href="#community" className="text-foreground hover:text-accent transition">
              Community
            </a>
            <a href="#contact" className="text-foreground hover:text-accent transition">
              Contact
            </a>
          </div>

          {/* CTA */}
          <button className="hidden md:block bg-accent text-accent-foreground px-6 py-2 rounded-lg hover:bg-accent/90 transition font-medium">
            Learn More
          </button>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 flex flex-col gap-4 pb-4">
            <a href="#features" className="text-foreground hover:text-accent">
              Features
            </a>
            <a href="#games" className="text-foreground hover:text-accent">
              Games
            </a>
            <a href="#community" className="text-foreground hover:text-accent">
              Community
            </a>
            <a href="#contact" className="text-foreground hover:text-accent">
              Contact
            </a>
            <button className="bg-accent text-accent-foreground px-6 py-2 rounded-lg w-full font-medium">
              Learn More
            </button>
          </div>
        )}
      </nav>
    </header>
  )
}

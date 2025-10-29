'use client'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 🎨 Updated color logic
  const navClass = scrolled
    ? 'backdrop-blur-md bg-gradient-to-r from-white/80 to-white/60 dark:from-slate-900/80 dark:to-slate-900/60 shadow-lg'
    : 'bg-transparent'

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav
      className={`fixed w-full z-40 transition-all duration-500 border-b border-transparent ${navClass}`}
    >
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 flex items-center justify-center text-white font-bold shadow-md group-hover:scale-105 transition-transform">
            P
          </div>
          <div className="text-base font-semibold text-slate-800 dark:text-white group-hover:text-indigo-600 transition">
            Prince Kumar
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-sm text-slate-700 dark:text-slate-200">
          <button
            onClick={() => scrollTo('about')}
            className="hover:text-indigo-600 transition"
          >
            About
          </button>
          <button
            onClick={() => scrollTo('portfolio')}
            className="hover:text-indigo-600 transition"
          >
            Work
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="hover:text-indigo-600 transition"
          >
            Contact
          </button>
          <a
            href="#contact"
            className="ml-2 px-5 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-500 text-white font-medium shadow-md hover:scale-105 transition-transform"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Quick Action */}
        <div className="md:hidden">
          <button
            className="w-10 h-10 rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 text-white shadow-md hover:scale-110 transition-transform"
            onClick={() => scrollTo('contact')}
          >
            ✉️
          </button>
        </div>
      </div>
    </nav>
  )
}

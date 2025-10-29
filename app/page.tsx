'use client'
import { motion } from 'framer-motion'
import Hero from './components/Hero'
import About from './components/About'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto px-6 py-16"
      >
        <About />
      </motion.section>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-slate-50 py-16"
      >
        <div className="max-w-6xl mx-auto px-6">
          <Portfolio />
        </div>
      </motion.section>

      <motion.section className="max-w-4xl mx-auto px-6 py-16">
        <Contact />
      </motion.section>

      <Footer />
    </main>
  )
}

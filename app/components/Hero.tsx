'use client'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <header id="home" className="min-h-[80vh] flex items-center bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-slate-900 dark:text-white">
            Hi, I&rsquo;m Prince Kumar {' '}
            {/* <span className="bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent">
              Full Stack Developer
            </span> */}
          </h1>

          {/* Title: Full Stack Developer */}
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-indigo-600 dark:text-indigo-400">
            Video Editor
          </h2>

          {/* Description - based on your resume */}
          <p className="mt-5 text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
            I edit cinematic videos, short-form reels, and promotional content cinematic cuts, color grading and motion graphics that convert viewers into fans. 
          </p>

          <div className="mt-8 flex gap-4 items-center">
            <a
              href="#portfolio"
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-500 text-white shadow-md hover:scale-105 transition-transform"
            >
              🎬 View Work
            </a>
            <a
              href="#contact"
              className="px-5 py-3 rounded-lg border-2 border-indigo-500 text-indigo-600 dark:text-indigo-400 font-medium hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition"
            >
              Contact Me
            </a>
          </div>

          {/* Tools Section */}
          <div className="mt-6 text-sm text-slate-600 dark:text-slate-400">
            <strong className="text-indigo-600 dark:text-indigo-400">Tools:</strong>{' '}
            Premiere Pro • After Effects • DaVinci Resolve
          </div>
        </motion.div>

        {/* Right Section - Video/Image */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl border border-indigo-200 dark:border-indigo-800">
            <img
              src="/developer-poster.jpg"
              alt="Full Stack Developer Illustration"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </header>
  )
}

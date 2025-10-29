'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'

const work = [
  { id: 1, title: 'Brand Promo', video: '/work1.mp4', poster: '/work1.jpg', tag: 'Promo', duration: '0:45' },
  { id: 2, title: 'Short Reel', video: '/work2.mp4', poster: '/work2.jpg', tag: 'Reel', duration: '0:30' },
  { id: 3, title: 'Documentary Clip', video: '/work3.mp4', poster: '/work3.jpg', tag: 'Documentary', duration: '1:20' }
]

export default function Portfolio() {
  const [playing, setPlaying] = useState<number | null>(null)

  return (
    <section id="portfolio" className="py-16 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center px-6">
        <h2 className="text-4xl font-extrabold mb-4">
          <span className="bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent">
            My Work
          </span>
        </h2>
        </div>
        <p className="text-center text-slate-600 dark:text-slate-300 mb-8">Selected video edits and reels — click a thumbnail to play.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {work.map((w) => (
            <motion.div
              key={w.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 * w.id }}
              className="rounded-2xl overflow-hidden bg-white dark:bg-slate-800 shadow-lg"
            >
              {/* If playing this id, show the video player */}
              {playing === w.id ? (
                <div className="relative">
                  <video
                    src={w.video}
                    controls
                    autoPlay
                    className="w-full h-64 sm:h-56 object-cover bg-black"
                  />
                  <button
                    onClick={() => setPlaying(null)}
                    aria-label="Close video"
                    className="absolute top-3 right-3 bg-white/90 dark:bg-slate-700/90 text-slate-900 dark:text-white rounded-full p-2 shadow hover:scale-105 transition"
                  >
                    ✕
                  </button>

                  <div className="p-4">
                    <h3 className="font-semibold text-lg text-slate-900 dark:text-white">{w.title}</h3>
                    <div className="mt-2 text-sm text-slate-500 dark:text-slate-300 flex items-center gap-3">
                      <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs">{w.tag}</span>
                      <span>{w.duration}</span>
                    </div>
                  </div>
                </div>
              ) : (
                // Poster thumbnail with play overlay
                <button
                  onClick={() => setPlaying(w.id)}
                  aria-label={`Play ${w.title}`}
                  className="relative w-full block group"
                >
                  <img
                    src={w.poster}
                    alt={w.title}
                    className="w-full h-64 sm:h-56 object-cover transform group-hover:scale-105 transition duration-500"
                    loading="lazy"
                  />

                  {/* gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-90" />

                  {/* Play button center */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="pointer-events-none flex items-center gap-3">
                      <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white text-2xl shadow-lg animate-pulse-slow">
                        ▶
                      </div>
                    </div>
                  </div>

                  {/* title & meta overlay bottom */}
                  <div className="absolute left-4 right-4 bottom-4 flex items-center justify-between text-white">
                    <div className="text-left">
                      <div className="font-semibold text-lg drop-shadow">{w.title}</div>
                      <div className="text-xs opacity-90 mt-1">{w.tag} • {w.duration}</div>
                    </div>
                    <div className="hidden sm:block text-sm bg-white/10 px-3 py-1 rounded-full">{'View'}</div>
                  </div>
                </button>
              )}

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

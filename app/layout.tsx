import './globals.css'
import Navbar from './components/Navbar' // ✅ fixed import path (assuming components folder is at project root)

export const metadata = {
  title: 'Prince Kumar — Video Editor',
  description:
    'Video editor portfolio — cinematic reels, promos, color grading, and motion design by Prince Kumar.',
  openGraph: {
    title: 'Prince Kumar — Video Editor',
    description:
      'Video editor portfolio — cinematic reels, promos, color grading, and motion design by Prince Kumar.',
    images: ['/demo-poster.jpg'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className="
          bg-gradient-to-b from-slate-50 to-white 
          dark:from-slate-950 dark:to-slate-900
          text-slate-900 dark:text-slate-100
          transition-colors duration-500
          font-[Inter,sans-serif]
        "
      >
        {/* Top Navigation */}
        <Navbar />

        {/* Main content area */}
        <main className="pt-20 relative overflow-hidden">
          {/* ✨ Ambient background gradient glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-violet-100/40 via-transparent to-indigo-100/40 dark:from-violet-900/10 dark:to-indigo-900/10 blur-3xl -z-10" />
          {children}
        </main>

        {/* Optional: soft bottom gradient fade */}
        <div className="h-24 bg-gradient-to-t from-white/60 dark:from-slate-950/60 to-transparent"></div>
      </body>
    </html>
  )
}

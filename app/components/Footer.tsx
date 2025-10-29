'use client'

export default function Footer() {
  return (
    <footer className="py-6 mt-12 border-t">
      <div className="max-w-6xl mx-auto px-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Prince Kumar  — Built with Next.js & Tailwind CSS. • <a href="https://vercel.com" target="_blank" rel="noreferrer" className="underline">Deployed on Vercel</a>
      </div>
    </footer>
  )
}

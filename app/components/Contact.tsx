'use client'

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950"
    >
      <div className="max-w-3xl mx-auto text-center px-6">
        {/* Heading */}
        <h2 className="text-4xl font-extrabold mb-4">
          <span className="bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent">
            Contact Me
          </span>
        </h2>

        {/* Subtitle */}
        <p className="text-slate-600 dark:text-slate-300 text-lg mb-6">
          Have a project in mind? I&rsquo;d love to hear from you!
        </p>
        <p className="text-slate-600 dark:text-slate-300 text-base mb-10 max-w-2xl mx-auto">
          Whether it&rsquo;s editing cinematic reels, building brand promos, or crafting creative campaigns —
          I&rsquo;m always excited to collaborate and bring ideas to life with a professional touch.  
          Let&rsquo;s create something impactful together.
        </p>

        {/* Contact Info */}
        <div className="space-y-4 text-slate-700 dark:text-slate-200 text-lg">
          <p>
            📧{' '}
            <a
              href="mailto:prince.kumar@mca.christuniversity.in"
              className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              princekumar@mca.christuniversity.in
            </a>
          </p>
          <p>
            📱{' '}
            <a
              href="tel:+919876543210"
              className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              +91 98765 43210
            </a>
          </p>
        </div>

        {/* Divider Line */}
        <div className="mt-10 mb-8 mx-auto w-32 h-[2px] bg-gradient-to-r from-violet-600 to-indigo-500"></div>

        {/* Social Buttons */}
        <div className="flex justify-center gap-5 flex-wrap">
          {/* Instagram Button */}
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="group px-6 py-3 rounded-lg bg-gradient-to-r from-pink-500 to-violet-500 text-white font-medium shadow-md hover:shadow-lg hover:scale-105 transition-transform"
          >
            <span className="inline-flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5 group-hover:scale-110 transition"
              >
                <path d="M7.75 2A5.75 5.75 0 0 0 2 7.75v8.5A5.75 5.75 0 0 0 7.75 22h8.5A5.75 5.75 0 0 0 22 16.25v-8.5A5.75 5.75 0 0 0 16.25 2h-8.5Zm0 1.5h8.5A4.25 4.25 0 0 1 20.5 7.75v8.5A4.25 4.25 0 0 1 16.25 20.5h-8.5A4.25 4.25 0 0 1 3.5 16.25v-8.5A4.25 4.25 0 0 1 7.75 3.5Zm8.25 2a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm-4.25 1A5.25 5.25 0 1 0 17 12 5.26 5.26 0 0 0 11.75 6.5Zm0 1.5A3.75 3.75 0 1 1 8 12a3.76 3.76 0 0 1 3.75-4Z" />
              </svg>
              Instagram
            </span>
          </a>

          {/* YouTube Button (filled background) */}
          <a
            href="https://youtube.com/"
            target="_blank"
            rel="noreferrer"
            className="group px-6 py-3 rounded-lg bg-gradient-to-r from-red-500 to-rose-600 text-white font-medium shadow-md hover:shadow-lg hover:scale-105 transition-transform"
          >
            <span className="inline-flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5 group-hover:scale-110 transition"
              >
                <path d="M19.615 3.184c1.013.27 1.81 1.066 2.08 2.08C22 6.6 22 12 22 12s0 5.4-.305 6.736c-.27 1.013-1.066 1.81-2.08 2.08C18.28 21 12 21 12 21s-6.28 0-7.615-.305c-1.013-.27-1.81-1.066-2.08-2.08C2 17.4 2 12 2 12s0-5.4.305-6.736c.27-1.013 1.066-1.81 2.08-2.08C5.72 3 12 3 12 3s6.28 0 7.615.184Zm-11.73 5.05v7.532L15.5 12 7.885 8.234Z" />
              </svg>
              YouTube
            </span>
          </a>
        </div>

        {/* Closing line */}
        <p className="text-slate-500 dark:text-slate-400 mt-12 text-sm max-w-2xl mx-auto">
          ✨ Let&rsquo;s connect, collaborate, and create something extraordinary — from concept to final cut.
          Every great story deserves an edit that shines.
        </p>
      </div>
    </section>
  )
}

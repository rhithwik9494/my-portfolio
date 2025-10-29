'use client'

export default function About() {
  return (
    <section
      id="about"
      className="py-20 text-center bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950"
    >
      {/* Heading */}
      <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
        <span className="bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent">
          About Me
        </span>
      </h2>

      {/* Paragraph */}
      <p className="text-slate-700 dark:text-slate-300 max-w-3xl mx-auto text-lg leading-relaxed">
        I&rsquo;m a passionate <span className="font-semibold text-indigo-600">video editor</span> who turns
        raw footage into captivating visual stories. With a strong eye for detail and color,
        I specialize in <strong>cinematic cuts, motion graphics,</strong> and <strong>sound design</strong> —
        crafting seamless narratives that keep viewers emotionally engaged.
      </p>

      <p className="text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mt-4 leading-relaxed">
        Every frame tells a story — and I love shaping that story. Whether it&rsquo;s creating
        short-form social reels, promotional edits, or full cinematic sequences, my goal is
        always to combine creativity and precision to deliver visually stunning results.
      </p>

      {/* Skills Grid */}
      <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {[
          'Premiere Pro',
          'After Effects',
          'DaVinci Resolve',
          'Motion Graphics',
        ].map((skill) => (
          <div
            key={skill}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-transform hover:scale-105 p-5 font-semibold text-slate-800 dark:text-white"
          >
            {skill}
          </div>
        ))}
      </div>

      {/* Small extra touch: experience/mission */}
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-10">
        ✨ Always exploring new techniques to bring emotion, rhythm, and story to life through every edit.
      </p>
    </section>
  )
}

export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold mb-6 text-center">About Me</h1>

      <div className="bg-white dark:bg-gray-800 shadow rounded-xl p-8">
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          Hi 👋 I’m <span className="font-semibold">CHARAN G B</span>, a
          passionate developer who loves building modern web applications using
          <span className="text-purple-600 dark:text-purple-400 font-semibold">
            {" "}
            Next.js, React, and TailwindCSS
          </span>
          . I enjoy solving problems and turning ideas into reality.
        </p>

        {/* Skills */}
        <h2 className="text-2xl font-semibold mt-8 mb-4">Skills</h2>
        <div className="flex flex-wrap gap-3">
          {["Next.js", "React", "TailwindCSS", "TypeScript", "Node.js"].map(
            (skill) => (
              <span
                key={skill}
                className="bg-purple-100 text-purple-700 dark:bg-purple-700 dark:text-purple-100 px-4 py-2 rounded-lg shadow text-sm"
              >
                {skill}
              </span>
            )
          )}
        </div>

        {/* Contact */}
        <h2 className="text-2xl font-semibold mt-8 mb-4">Get in Touch</h2>
        <p className="text-gray-700 dark:text-gray-300">
          📧 Email:{" "}
          <a
            href="mailto:saranchaba@gmail.com"
            className="text-purple-600 dark:text-purple-400 hover:underline"
          >
            saranchaba@gmail.com
          </a>
        </p>
      </div>
    </main>
  );
}


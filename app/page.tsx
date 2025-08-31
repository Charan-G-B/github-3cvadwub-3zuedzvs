import Link from "next/link";
import { getAllProjects } from "@/lib/projects";

export default function Home() {
  const projects = getAllProjects();

  // Choose featured projects by slug
  const featuredSlugs = ["nextjs-portfolio", "api-dashboard"];
  const featured = projects.filter((p) => featuredSlugs.includes(p.slug));

  return (
    <main className="max-w-6xl mx-auto py-12 px-6">
      {/* Hero section */}
      <section className="text-center mb-12">
        <h1 className="text-5xl font-extrabold mb-4">
          Welcome to My <span className="text-blue-600">Portfolio</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Showcasing my best projects and blogs with clean design and smooth experience 🚀
        </p>
      </section>

      {/* Featured Projects */}
      <section>
        <h2 className="text-3xl font-bold mb-8 text-center">✨ Featured Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featured.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group block rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-md hover:shadow-xl transition-all bg-white dark:bg-gray-900"
            >
              <h3 className="text-2xl font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                {project.title}
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400 line-clamp-3">
                {project.description}
              </p>
              <p className="mt-4 text-sm text-gray-400">{project.date}</p>
            </Link>
          ))}
        </div>

        {/* View All Projects button */}
        <div className="mt-12 text-center">
          <Link
            href="/projects"
            className="px-6 py-3 bg-blue-600 text-white font-medium rounded-xl shadow hover:bg-blue-700 dark:hover:bg-blue-500 transition"
          >
            View All Projects →
          </Link>
        </div>
      </section>
    </main>
  );
}

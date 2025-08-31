// app/blog/[slug]/page.tsx
import { notFound } from "next/navigation";
import projects from "@/data/projects.json"; // ✅ Correct absolute import

type Project = {
  slug: string;
  title: string;
  description: string;
  date: string;
  content?: string;
};

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const project: Project | undefined = projects.find(
    (p: Project) => p.slug === params.slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="max-w-3xl mx-auto py-10">
      <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
      <p className="text-gray-500 text-sm mb-6">{project.date}</p>
      <p className="text-lg mb-8">{project.description}</p>

      {project.content ? (
        <article className="prose">{project.content}</article>
      ) : (
        <p className="text-gray-600">
          Full blog content coming soon for <b>{project.title}</b>.
        </p>
      )}
    </main>
  );
}

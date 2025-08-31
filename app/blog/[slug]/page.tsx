// app/projects/[slug]/page.tsx
import data from "@/data/projects.json";
interface Props {
  params: { slug: string };
}

export default function ProjectPage({ params }: Props) {
  const project = data.find((p) => p.slug === params.slug);

  if (!project) {
    return <div className="p-6">Project not found</div>;
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold mb-4">{project.title}</h1>
      <p className="mb-6">{project.description}</p>
      <a
        href={project.link}
        target="_blank"
        className="text-blue-600 hover:underline"
      >
        Visit Project →
      </a>
    </div>
  );
}

import { getAllProjects } from "@/lib/projects";
import ProjectsSearch from "./ProjectsSearch"; // import client component

export default function ProjectsPage() {
  const projects = getAllProjects(); // runs on server

  return (
    <main className="max-w-4xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">All Projects</h1>
      <ProjectsSearch projects={projects} />
    </main>
  );
}



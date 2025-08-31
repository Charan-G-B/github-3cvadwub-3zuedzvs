import React from "react";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const projectsDir = path.join(process.cwd(), "content", "projects");

interface Project {
  slug: string;
  title: string;
  description: string;
  date: string;
  content: string;
}

// ✅ Generate all possible routes
export async function generateStaticParams() {
  const files = fs.readdirSync(projectsDir);
  return files.map((file) => ({
    slug: file.replace(/\.md$/, ""),
  }));
}

// ✅ Fetch a project by slug
function getProjectBySlug(slug: string): Project {
  const filePath = path.join(projectsDir, `${slug}.md`);
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContent);

  return {
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    content,
  };
}

// ✅ Page Component
export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);

  return (
    <main className="prose dark:prose-invert mx-auto p-8">
      <h1>{project.title}</h1>
      <p className="text-sm text-gray-400">{project.date}</p>
      <p className="text-lg">{project.description}</p>

      <article dangerouslySetInnerHTML={{ __html: marked(project.content) }} />
    </main>
  );
}

import fs from "fs";
import path from "path";
import matter from "gray-matter";

// Paths
const projectsDir = path.join(process.cwd(), "projects");
const projectsJson = path.join(process.cwd(), "data", "projects.json");

// ✅ Get all projects (from JSON + .md content)
export function getAllProjects() {
  const jsonData = fs.readFileSync(projectsJson, "utf-8");
  const projects = JSON.parse(jsonData);

  return projects.map((proj: any) => {
    const filePath = path.join(projectsDir, `${proj.slug}.md`);
    let content = "";

    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const { content: mdContent } = matter(fileContent);
      content = mdContent;
    }

    return {
      ...proj,
      content, // add markdown body if exists
    };
  });
}

// ✅ Get single project by slug
export function getProjectBySlug(slug: string) {
  const jsonData = fs.readFileSync(projectsJson, "utf-8");
  const projects = JSON.parse(jsonData);

  const project = projects.find((p: any) => p.slug === slug);
  if (!project) return null;

  const filePath = path.join(projectsDir, `${slug}.md`);
  let content = "";

  if (fs.existsSync(filePath)) {
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { content: mdContent } = matter(fileContent);
    content = mdContent;
  }

  return {
    ...project,
    content,
  };
}


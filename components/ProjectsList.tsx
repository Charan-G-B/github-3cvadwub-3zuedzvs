"use client";
import { useState, useMemo } from "react";
import Link from "next/link";

export default function ProjectsList({ projects }: { projects: any[] }) {
  const [query, setQuery] = useState("");
  const [tagFilter, setTagFilter] = useState("");

  // 🔹 Collect all unique tags from your projects
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    projects.forEach((p) => {
      if (Array.isArray(p.tags)) {
        p.tags.forEach((t: string) => tags.add(t));
      }
    });
    return Array.from(tags);
  }, [projects]);

  // 🔎 Filter projects
  const filtered = useMemo(() => {
    if (!Array.isArray(projects)) return [];
    return projects.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        (Array.isArray(p.tags) &&
          p.tags.some((tag: string) =>
            tag.toLowerCase().includes(query.toLowerCase())
          ));

      const matchesTag = tagFilter
        ? Array.isArray(p.tags) && p.tags.includes(tagFilter)
        : true;

      return matchesSearch && matchesTag;
    });
  }, [query, tagFilter, projects]);

  return (
    <div>
      {/* 🔎 Search Input */}
      <input
        type="text"
        placeholder="Search projects..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border p-2 mb-4 w-full"
      />

      {/* 🏷️ Tag Dropdown */}
      <select
        value={tagFilter}
        onChange={(e) => setTagFilter(e.target.value)}
        className="border p-2 mb-4 w-full"
      >
        <option value="">All Tags</option>
        {allTags.map((tag) => (
          <option key={tag} value={tag}>
            {tag}
          </option>
        ))}
      </select>

      {/* 📂 Projects List */}
      <ul className="space-y-6">
        {filtered.map((project) => (
          <li key={project.slug} className="border-b pb-4">
            <Link
              href={`/projects/${project.slug}`}
              className="text-2xl font-bold hover:underline"
            >
              {project.title}
            </Link>
            <p>{project.description}</p>
            <p className="text-sm text-gray-500">{project.date}</p>

            {/* show tags */}
            {Array.isArray(project.tags) && (
              <div className="mt-2 flex flex-wrap gap-2">
                {project.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-xs bg-gray-200 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

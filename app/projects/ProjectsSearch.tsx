"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

export default function ProjectsSearch({ projects }: { projects: any[] }) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("All");

  // collect unique tags
  const allTags = ["All", ...new Set(projects.flatMap((p) => p.tags || []))];

  // filter projects
  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesQuery =
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        (p.content && p.content.toLowerCase().includes(query.toLowerCase()));

      const matchesTag =
        activeTag === "All" ||
        (Array.isArray(p.tags) && p.tags.includes(activeTag));

      return matchesQuery && matchesTag;
    });
  }, [query, activeTag, projects]);

  return (
    <div>
      {/* search box */}
      <input
        type="text"
        placeholder="Search projects..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border p-2 mb-4 w-full rounded"
      />

      {/* filter buttons */}
      <div className="flex flex-wrap gap-2 mb-6">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-3 py-1 rounded-full border ${
              activeTag === tag
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* project list */}
      <div className="grid grid-cols-1 gap-6">
        {filtered.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="block border rounded-lg p-6 shadow hover:shadow-lg transition"
          >
            <h2 className="text-2xl font-semibold">{project.title}</h2>
            <p className="text-gray-600">{project.description}</p>
            <p className="text-sm text-gray-400 mt-2">{project.date}</p>
          </Link>
        ))}

        {filtered.length === 0 && (
          <p className="text-gray-500">No projects found.</p>
        )}
      </div>
    </div>
  );
}

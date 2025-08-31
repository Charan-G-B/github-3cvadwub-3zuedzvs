import Link from "next/link";

interface CardProps {
  slug: string;
  title: string;
  description: string;
  tags: string[];
}

export default function Card({ slug, title, description, tags }: CardProps) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition bg-white dark:bg-gray-800">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300 mb-2">{description}</p>
      <div className="flex gap-2 flex-wrap mb-3">
        {tags.map((tag, i) => (
          <span
            key={i}
            className="text-sm bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 px-2 py-1 rounded"
          >
            {tag}
          </span>
        ))}
      </div>
      <Link
        href={`/projects/${slug}`}
        className="text-blue-600 dark:text-blue-400 hover:underline"
      >
        Read more →
      </Link>
    </div>
  );
}

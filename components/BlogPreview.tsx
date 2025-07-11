import React from "react";
import Link from "next/link";

interface BlogProps {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  date: string;
  slug: string;
}

const BlogPreview: React.FC<BlogProps> = ({ title, category, description, technologies, date, slug }) => {
  return (
    <div className="py-4 space-y-2">
      <Link href={`/blogs/${slug}`} className="block">
        <h2 className="text-base font-bold text-yellow hover:underline">{title}</h2>
      </Link>
      <div className="flex flex-wrap space-x-3">
        {technologies.map((tech, index) => (
          <span key={index} className="bg-background border border-grey text-grey px-2 py-1 rounded text-xs">
            {tech}
          </span>
        ))}
      </div>
      <p className="text-base">{description}</p>
      <p className="text-sm text-gray-500">{date} - {category}</p>

    </div>
  );
};

export default BlogPreview;
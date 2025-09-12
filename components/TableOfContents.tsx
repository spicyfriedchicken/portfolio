"use client";

import React, { useEffect, useState } from "react";

interface TableOfContentsProps {
  exclude?: string | string[];
  indentDepth?: number;
  asDisclosure?: boolean;
}

const TableOfContents: React.FC<TableOfContentsProps> = ({
  exclude = "",
  indentDepth = 3,
  asDisclosure = false,
}) => {
  const [headings, setHeadings] = useState<
    Array<{ id: string; text: string; level: number }>
  >([]);
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const articleElement = document.querySelector("article.prose");
    if (!articleElement) return;

    const elements = articleElement.querySelectorAll("h1, h2, h3, h4, h5, h6");
    const headingsList = Array.from(elements).map((element) => {
      const level = parseInt(element.tagName[1]);

      if (!element.id) {
        element.id =
          element.textContent?.toLowerCase().replace(/[^a-z0-9]+/g, "-") ?? "";
      }

      return {
        id: element.id,
        text: element.textContent ?? "",
        level,
      };
    });

    const excludeRegex = Array.isArray(exclude)
      ? new RegExp(`^(${exclude.join("|")})$`, "i")
      : new RegExp(`^(${exclude})$`, "i");

    const filteredHeadings = headingsList.filter(
      (heading) => !excludeRegex.test(heading.text),
    );

    setHeadings(filteredHeadings);
  }, [exclude]);

  const getBulletStyle = (level: number) => {
    switch (level) {
      case 1:
        return 'before:content-[">"] before:mr-2 before:text-gray-300 font-semibold'; // Filled bullet for h1
      case 2:
        return 'before:content-["∘"] before:mr-2 before:text-gray-300'; // Hollow bullet for h2
      case 3:
        return 'before:content-["−"] before:mr-2 before:text-gray-300'; // Dash for h3
      default:
        return 'before:content-[""] before:mr-4'; // No bullet, just indentation
    }
  };

  const tocList = (
    <ul className="space-y-2 text-gray-300">
      {headings.map((heading) => {
        const indentClass =
          heading.level === 1
            ? ""
            : heading.level === 2
              ? "ml-4"
              : heading.level === 3
                ? "ml-8"
                : "ml-12";

        return (
          <li
            key={heading.id}
            className={`${indentClass} ${getBulletStyle(heading.level)} flex items-center hover:text-grey3 transition-colors duration-200`}
          >
            <a href={`#${heading.id}`}>{heading.text}</a>
          </li>
        );
      })}
    </ul>
  );

  if (asDisclosure) {
    return (
      <details
        open
        className="mt-2 mb-6 bg-background border p-4 rounded-lg max-md:w-full md:w-1/2 "
        onToggle={(e) => setIsOpen((e.target as HTMLDetailsElement).open)}
      >
        <summary
          className={`text-grey3 text-lg font-semibold cursor-pointer ${isOpen ? "mb-4" : ""}`}
        >
          Table of Contents
        </summary>
        <div className="text-sm font-light">{tocList}</div>
      </details>
    );
  }

  return (
    <div className="mb-8">
      <h2 className="text-grey3 text-lg  mb-4">Table of Contents</h2>
      <div className="text-sm font-light">{tocList}</div>
    </div>
  );
};

export default TableOfContents;

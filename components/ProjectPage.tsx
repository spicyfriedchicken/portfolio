// ProjectPage.tsx

"use client";

import React from "react";
import Nav from "@/components/Nav";
import ProjectItem from "@/components/ProjectItem";
import { Project } from "@/types";

interface ProjectPageProps {
  projects: Project[];
  searchQuery: string;
  activeTag: string;
}

const ProjectSkeleton = () => (
  <div className="flex flex-row my-4 relative justify-center min-h-[275px] animate-pulse">
    <div className="flex-grow bg-background rounded h-[275px]" />
    <div className="max-md:absolute flex flex-col md:ml-4 max-md:h-full justify-evenly md:w-1/2 space-y-4">
      <div className="h-4 bg-background rounded w-1/4" />
      <div className="h-6 bg-background rounded w-3/4" />
      <div className="flex gap-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-6 bg-background rounded w-16" />
        ))}
      </div>
      <div className="h-20 bg-background rounded" />
    </div>
  </div>
);

const PROF_ITEMS = [
  { label: "All" },
  { label: "ML/AI" },
  { label: "Graphics" },
  { label: "Systems" },
];

const ITEMS_PER_PAGE = 5;

const ProjectPage: React.FC<ProjectPageProps> = ({
  projects,
  searchQuery = "",
  activeTag = "All",
}) => {
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [filteredProjects, setFilteredProjects] =
    React.useState<Project[]>(projects);
  const [query, setQuery] = React.useState(searchQuery);
  const [tag, setTag] = React.useState(activeTag);
  const [currentPage, setCurrentPage] = React.useState(1);

  React.useEffect(() => {
    filterProjects(projects, query, tag);
  }, [projects, query, tag]);

  const filterProjects = (projects: Project[], query: string, tag: string) => {
    try {
      const filtered = projects.filter((project) => {
        const queryLower = query.toLowerCase();

        const matchesSearchQuery =
          project.title.toLowerCase().includes(queryLower) ||
          project.category.toLowerCase().includes(queryLower) ||
          project.tag.some((t) => t.toLowerCase().includes(queryLower));

        const matchesTag = tag === "All" || project.tag.includes(tag);
        return matchesSearchQuery && matchesTag;
      });

      setFilteredProjects(filtered);
      setCurrentPage(1);
    } catch (err) {
      setError("Error filtering projects");
      console.error(err);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleTagClick = (newTag: string) => {
    setTag(newTag);
  };

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentProjects = filteredProjects.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  if (error) {
    return (
      <div className=" text-center py-8">
        {error}
        <button
          onClick={() => setError(null)}
          className="ml-4 px-4 py-2 bg-background text-grey3 rounded hover:bg-grey3"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <section id="home">
      <div className="flex flex-col max-w-4xl m-auto text-grey text-lg">
        <div className="flex justify-center md:justify-start my-5">
          <Nav />
        </div>
        <h1 className="text-3xl py-5 font-bold max-md:text-center text-grey3">
          Projects
        </h1>

        {/* Search and Filter Controls */}
        <div className="flex flex-col md:flex-row justify-between">
          <div className="flex flex-col space-y-2 md:w-2/5">
            <h4 className="text-xs text-grey max-md:text-center">By name</h4>
            <div className="relative pb-4 text-base">
              <input
                type="text"
                aria-label="Search projects"
                placeholder="Search projects"
                value={query}
                onChange={handleSearchChange}
                className="block w-full rounded-md px-4 py-1 focus:border-e-cyan-50 focus:ring-primary-500 text-grey2 bg-background border border-white text-gray3"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="absolute right-3 top-2 h-4 w-5 text-grey3"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          <div className="flex flex-col space-y-2 pb-4 md:w-3/5">
            <h4 className="text-xs text-grey md:text-end max-md:text-center">
              By category
            </h4>
            <div className="text-sm flex flex-row justify-center md:justify-end">
              <div className="space-x-2 text-sm max-md:w-full flex flex-row flex-wrap max-md:justify-center">
                {PROF_ITEMS.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleTagClick(item.label)}
                    className={`block md:inline-block rounded ${
                      tag === item.label
                        ? "bg-grey3 text-background"
                        : "bg-background text-grey hover:bg-grey3 hover:text-background"
                    } border-grey border px-3 py-1`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <hr />

        {/* Project List */}
        <div className="flex flex-col py-6 justify-evenly">
          {isLoading ? (
            [...Array(ITEMS_PER_PAGE)].map((_, i) => (
              <ProjectSkeleton key={i} />
            ))
          ) : currentProjects.length > 0 ? (
            currentProjects.map((project, idx) => (
              <ProjectItem key={`${project.title}-${idx}`} {...project} />
            ))
          ) : (
            <p className="text-center py-8 text-gray-400">No projects found.</p>
          )}
        </div>

        {/* Pagination */}
        <div className="flex justify-between py-4">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className={`block md:inline-block rounded px-3 py-1 ${
              currentPage === 1
                ? "bg-[#222222] text-grey cursor-not-allowed"
                : "bg-background text-grey border-grey hover:bg-grey hover:text-background border"
            }`}
          >
            Previous
          </button>

          <span className="text-gray-400">
            Page {currentPage} of{" "}
            {Math.ceil(filteredProjects.length / ITEMS_PER_PAGE)}
          </span>

          <button
            onClick={() =>
              setCurrentPage((prev) =>
                Math.min(
                  prev + 1,
                  Math.ceil(filteredProjects.length / ITEMS_PER_PAGE),
                ),
              )
            }
            disabled={startIndex + ITEMS_PER_PAGE >= filteredProjects.length}
            className={`block md:inline-block rounded px-3 py-1 ${
              startIndex + ITEMS_PER_PAGE >= filteredProjects.length
                ? "bg-[#222222] text-grey cursor-not-allowed"
                : "bg-background text-grey border-grey hover:bg-grey3 hover:text-background border"
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectPage;

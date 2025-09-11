"use client";

import React, { ReactNode } from "react";
import Nav from "./Nav";

interface BlogLayoutProps {
  children: ReactNode;
}

const BlogLayout = ({ children }: BlogLayoutProps) => {
  return (
    <section id="home">
      <div className="flex flex-col max-w-4xl m-auto text-grey text-lg text-mono">
        <div className="flex justify-center md:justify-start my-5">
          <Nav />
        </div>
        <h1 className="text-3xl py-5 font-bold max-md:text-center text-grey3">
          Blogs
        </h1>

        {/* Search and Filter Controls */}
        <div className="flex flex-col md:flex-row justify-between">
          <div className="flex flex-col space-y-2 md:w-2/5">
            <h4 className="text-xs text-grey max-md:text-center">By name</h4>
            <div className="relative pb-4 text-base">
              <input
                type="text"
                aria-label="Search blogs"
                placeholder="Search blogs"
                className="block w-full rounded-md px-4 py-1 focus:border-primary-500 focus:ring-primary-500 text-grey3 border border-grey3 bg-background text-gray-200"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="absolute right-3 top-2 h-4 w-5 text-grey"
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

          {/* Empty div to maintain layout spacing */}
          <div className="flex flex-col md:w-3/5" />
        </div>

        <hr className="border-gray-800" />
        {children}
      </div>
    </section>
  );
};

export default BlogLayout;

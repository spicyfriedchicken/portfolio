"use client";

import React, { useState } from "react";
import { blogList } from "@/public/data/blogList";
import BlogLayout from "./BlogLayout";
import BlogPreview from "./BlogPreview";

const BlogList = () => {
  const [blogs] = useState(blogList);

  return (
    <BlogLayout>
      <div className="flex flex-col justify-evenly">
        {blogs.map((blog, index) => (
          <BlogPreview key={index} {...blog} />
        ))}
      </div>
    </BlogLayout>
  );
};

export default BlogList;
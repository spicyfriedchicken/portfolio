"use client";

import React, { useState, useEffect, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { MDXProvider } from "@mdx-js/react";
import Nav from "./Nav";
interface ComponentProps {
  children?: ReactNode;
  src?: string;
  alt?: string;
  className?: string;
  href?: string;
  [key: string]: any;
}

const components = {
  // Headers with blog-specific classes
  h1: (props: ComponentProps) => <h1 className="mdx-h1" {...props} />,
  h2: (props: ComponentProps) => <h2 className="mdx-h2" {...props} />,
  h3: (props: ComponentProps) => <h3 className="mdx-h3" {...props} />,

  // Enhanced image component
  img: ({ src, alt, ...props }: ComponentProps) => {
    if (!src) return null;

    const isExternal = src.startsWith("http");

    return (
      <div className="my-12 relative w-full">
        <div className="relative aspect-[16/9] w-full">
          {isExternal ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={alt || "Blog image"}
              className="rounded-lg object-contain w-full h-full"
              {...props}
            />
          ) : (
            <Image
              src={src}
              alt={alt || "Blog image"}
              fill
              className="rounded-lg object-contain"
              priority={true}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 50vw"
              {...props}
            />
          )}
        </div>
        {alt && (
          <figcaption className="text-center text-sm text-gray-400 mt-2">
            {alt}
          </figcaption>
        )}
      </div>
    );
  },

  // Other components
  p: (props: ComponentProps) => (
    <p className="text-gray-300 text-lg leading-relaxed my-6" {...props} />
  ),

  a: (props: ComponentProps) => (
    <Link
      {...props}
      href={props.href || "#"}
      className="text-blue-400 hover:text-blue-300 underline transition-colors"
    />
  ),

  ul: (props: ComponentProps) => (
    <ul
      className="list-disc list-inside text-gray-300 my-6 space-y-2"
      {...props}
    />
  ),
  ol: (props: ComponentProps) => (
    <ol
      className="list-decimal list-inside text-gray-300 my-6 space-y-2"
      {...props}
    />
  ),
  li: (props: ComponentProps) => (
    <li className="text-lg leading-relaxed ml-4" {...props} />
  ),
};

interface BlogContentProps {
  mdxContent: ReactNode;
  title?: string;
  author?: string;
  date?: string;
  readTime?: string;
  category?: string;
}

const BlogContent = ({
  mdxContent,
  title = "Untitled",
  author = "Oscar Abreu",
  date = "September 25, 2023",
  readTime = "24 min read",
  category = "Blogs",
}: BlogContentProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen font-body  bg-background">
      <main className="text-sm my-5 mx-5">
        <div className="flex flex-col max-w-3xl m-auto text-grey2 text-base ">
          <div className="flex justify-center md:justify-start my-5">
            <Nav />
          </div>

          {/* Blog Header */}
          <div className="mb-9">
            <div className="flex items-center space-x-4 mb-4">
              <Link
                href="/blogs"
                className="text-gray-400 hover:text-grey2 transition-colors flex items-center"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                {category}
              </Link>
            </div>

            <h1 className="text-4xl font-bold text-yellow mb-8 tracking-normal">
              {title}
            </h1>

            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <Image
                  src="/headshot.webp"
                  alt={author}
                  width={40}
                  height={40}
                  className="rounded-full mr-3"
                />
                <div>
                  <p className="text-grey2 font-medium">{author}</p>
                  <div className="flex items-center text-gray-400 text-sm ">
                    <span>{date}</span>
                    <span className="mx-2">•</span>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {readTime}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* MDX Content */}
          <article className="prose prose-invert mdx-content max-w-none leading-relaxed">
            {mdxContent}
          </article>
        </div>
      </main>
    </div>
  );
};

export default BlogContent;

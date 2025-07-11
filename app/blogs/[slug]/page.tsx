// app/blogs/[slug]/page.tsx
import { compileMDX } from 'next-mdx-remote/rsc';
import BlogContent from '@/components/BlogContent';
import fs from 'fs/promises';
import path from 'path';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypePrismPlus from 'rehype-prism-plus';
import rehypeCodeTitles from 'rehype-code-titles';
import remarkGfm from 'remark-gfm';
import TableOfContents from '@/components/TableOfContents';

export const dynamic = 'force-dynamic';

interface FrontMatter {
  title?: string;
  author?: string;
  date?: string;
  readTime?: string;
  category?: string;
}

const components = {
  TableOfContents: TableOfContents,
};

async function getBlogContent(slug: string): Promise<{
  content: React.ReactNode;
  frontmatter: FrontMatter;
}> {
  const filePath = path.join(process.cwd(), 'content/blogs', `${slug}.mdx`);
  const source = await fs.readFile(filePath, 'utf-8');
  
  const { content, frontmatter } = await compileMDX({
    source,
    components,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [
          remarkMath,
          remarkGfm,
        ],
        rehypePlugins: [
          rehypeCodeTitles,
          [rehypePrismPlus, { 
            ignoreMissing: true,
            showLineNumbers: true 
          }],
          [rehypeKatex, {
            strict: false,
            output: 'html'
          }]
        ],
      }
    }
  });

  return {
    content,
    frontmatter: frontmatter as FrontMatter
  };
}

export async function generateStaticParams() {
  const blogsDirectory = path.join(process.cwd(), 'content/blogs');
  const filenames = await fs.readdir(blogsDirectory);
  
  return filenames.map(filename => ({
    slug: filename.replace(/\.mdx$/, '')
  }));
}

export default async function Page({ params }: { params: { slug: string } }) {
  const { content: mdxContent, frontmatter } = await getBlogContent(params.slug);
  
  return (
    <BlogContent 
      mdxContent={mdxContent}
      title={frontmatter.title}
      author={frontmatter.author}
      date={frontmatter.date}
      readTime={frontmatter.readTime}
      category={frontmatter.category}
    />
  );
}
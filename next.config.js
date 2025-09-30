// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
  experimental: {
    mdxRs: true,
  },
};

const withMDX = async () => {
  const [
    { default: createMDX },
    { default: remarkMath },
    { default: rehypeKatex },
    { default: rehypePrism },
    { default: remarkGfm },
  ] = await Promise.all([
    import("@next/mdx"),
    import("remark-math"),
    import("rehype-katex"),
    import("rehype-prism-plus"),
    import("remark-gfm"),
  ]);

  return createMDX({
    extension: /\.mdx?$/,
    options: {
      remarkPlugins: [remarkMath, remarkGfm],
      rehypePlugins: [rehypeKatex, rehypePrism],
    },
  })(nextConfig);
};

module.exports = withMDX();

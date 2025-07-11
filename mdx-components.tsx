'use client'
 
import type { MDXComponents } from 'mdx/types'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { MathJax } from 'better-react-mathjax'
 
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => <h1 className="text-3xl font-bold mt-8 mb-4 text-yellow">{children}</h1>,
    h2: ({ children }) => <h2 className="text-2xl font-semibold mt-6 mb-3 text-yellow">{children}</h2>,
    p: ({ children }) => <p className="text-grey my-4">{children}</p>,
    code: ({ children }) => (
      <SyntaxHighlighter language="javascript" style={tomorrow} className="rounded-md my-4">
        {children as string}
      </SyntaxHighlighter>
    ),
    pre: ({ children }) => <div className="my-4">{children}</div>,
    MathJax: ({ children }) => <MathJax className="my-4 text-grey">{children}</MathJax>,
    ...components,
  }
}
/** @format */

"use client";
import '@/styles/globals.css'
import 'katex/dist/katex.min.css'
import '@/styles/blog-content.css'
import '@/styles/prism-one-dark.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head />
      <body>{children}</body>
    </html>
  );
}
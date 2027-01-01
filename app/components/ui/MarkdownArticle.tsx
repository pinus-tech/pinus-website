"use client";

import React, { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { usePathname, useSearchParams } from "next/navigation";
import { slugify } from "@/lib/utils/slugify";

function extractNodeText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractNodeText).join("");
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractNodeText(node.props.children);
  }
  return "";
}

function createHeading(Tag: "h1" | "h2" | "h3" | "h4", className: string) {
  function Heading({ children }: { children?: React.ReactNode }) {
    const id = slugify(extractNodeText(children));
    return (
      <Tag id={id || undefined} className={`scroll-mt-24 ${className}`}>
        {children}
      </Tag>
    );
  }
  Heading.displayName = `Markdown${Tag.toUpperCase()}`;
  return Heading;
}

const H1 = createHeading(
  "h1",
  "text-3xl font-bold text-[#232e6e] mt-8 mb-4 leading-tight"
);
const H2 = createHeading(
  "h2",
  "text-2xl font-bold text-[#232e6e] mt-8 mb-3 leading-snug"
);
const H3 = createHeading(
  "h3",
  "text-xl font-semibold text-[#232e6e] mt-6 mb-2 leading-snug"
);
const H4 = createHeading(
  "h4",
  "text-lg font-semibold text-gray-900 mt-5 mb-2"
);

export default function MarkdownArticle({
  content,
  className = "",
}: {
  content: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash;
      if (hash && containerRef.current) {
        let id = hash.slice(1);
        try {
          id = decodeURIComponent(id);
        } catch {
          return;
        }
        const element = id ? document.getElementById(id) : null;
        if (element) {
          setTimeout(() => {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 100);
        }
      }
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, [pathname, searchParams, content]);

  if (!content.trim()) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={`text-gray-800 leading-relaxed [&_p]:mb-4 [&_p]:text-[16px] [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:my-1.5 [&_blockquote]:my-4 [&_blockquote]:border-l-4 [&_blockquote]:border-[#ebb727] [&_blockquote]:bg-slate-50 [&_blockquote]:px-4 [&_blockquote]:py-2 [&_blockquote]:text-gray-700 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-sm [&_pre]:my-4 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-slate-900 [&_pre]:p-4 [&_pre]:text-sm [&_pre]:text-slate-100 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_table]:my-6 [&_table]:w-full [&_table]:border-collapse [&_table]:overflow-x-auto [&_table]:text-sm [&_th]:border [&_th]:border-slate-200 [&_th]:bg-slate-100 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold [&_td]:border [&_td]:border-slate-200 [&_td]:px-3 [&_td]:py-2 [&_hr]:my-8 [&_hr]:border-slate-200 ${className}`.trim()}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: H1,
          h2: H2,
          h3: H3,
          h4: H4,
          a: ({ href, children, ...props }) => {
            const isHash = href?.startsWith("#");
            const isExternal = href?.startsWith("http");
            return (
              <a
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="text-blue-main underline underline-offset-2 hover:text-red-600 break-words"
                onClick={(e) => {
                  if (isHash && href) {
                    e.preventDefault();
                    let id = href.slice(1);
                    try {
                      id = decodeURIComponent(id);
                    } catch {
                      return;
                    }
                    const target = id ? document.getElementById(id) : null;
                    if (target) {
                      window.history.pushState(null, "", href);
                      target.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }
                  }
                }}
                {...props}
              >
                {children}
              </a>
            );
          },
          img: ({ src, alt }) => (
            <img
              src={src}
              alt={alt || ""}
              className="my-6 h-auto max-w-full rounded-xl shadow-sm"
            />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

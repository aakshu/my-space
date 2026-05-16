import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { BlogPostMeta, BlogPost } from "./types";

const contentDirectory = path.join(process.cwd(), "src/content");

export interface ContentMeta {
  title: string;
  description?: string;
  [key: string]: unknown;
}

export interface ContentData<T = ContentMeta> {
  content: string;
  meta: T;
}

export function getContent<T = ContentMeta>(slug: string): ContentData<T> {
  const filePath = path.join(contentDirectory, `${slug}.mdx`);
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    content,
    meta: data as T,
  };
}

export function getAllBlogPosts(): Omit<BlogPost, "content">[] {
  const blogDir = path.join(contentDirectory, "blog");

  if (!fs.existsSync(blogDir)) {
    return [];
  }

  const files = fs.readdirSync(blogDir);

  const posts = files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const filePath = path.join(blogDir, file);
      const fileContents = fs.readFileSync(filePath, "utf8");
      const { data } = matter(fileContents);

      return {
        slug,
        meta: data as BlogPostMeta,
      };
    });

  // Sort by date (newest first)
  return posts.sort(
    (a, b) => new Date(b.meta.date).getTime() - new Date(a.meta.date).getTime()
  );
}

export function getBlogPost(slug: string): BlogPost | null {
  const blogDir = path.join(contentDirectory, "blog");
  const filePath = path.join(blogDir, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    content,
    meta: data as BlogPostMeta,
  };
}

export function getAllBlogSlugs(): string[] {
  const blogDir = path.join(contentDirectory, "blog");

  if (!fs.existsSync(blogDir)) {
    return [];
  }

  return fs
    .readdirSync(blogDir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

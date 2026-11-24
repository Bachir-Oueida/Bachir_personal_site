import { notFound } from "next/navigation";
import Image from "next/image";
import JsonLd from "../../../components/JsonLd";
import { getBlogBySlug, formatDate } from "../../../utils/blogUtils";
import { sanitizeBlogHtml, getCanonicalBlogSlug } from "../../../utils/blogContent";
import { articleSchema, breadcrumbSchema } from "../../../lib/schema";
import { buildMetadata, truncate } from "../../../lib/site";
import "../../../styles/blogPost.css";
import blogbg from "../../../../public/images/blogs/bg-blogs-optimized.jpg";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) return {};

  // Syndicated copies point their canonical at the original article on this site.
  const canonicalSlug = getCanonicalBlogSlug(slug);

  return buildMetadata({
    title: truncate(blog.title, 60),
    description: truncate(blog.excerpt, 155),
    path: `/blog/${canonicalSlug}`,
    type: "article",
    publishedTime: blog.publishedDate,
  });
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const path = `/blog/${blog.slug}`;

  return (
    <div className="min-h-screen">
      <JsonLd
        data={articleSchema({
          headline: truncate(blog.title, 110),
          description: truncate(blog.excerpt, 200),
          path: `/blog/${getCanonicalBlogSlug(blog.slug)}`,
          datePublished: blog.publishedDate,
          authorName: blog.author,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "News", path: "/blog" },
          { name: blog.title, path },
        ])}
      />
      <article className="blog-post">
        <div className="blog-post-header">
          <div className="blog-post-image">
            <Image
              src={blogbg}
              alt="Los Angeles luxury real estate news"
              width={1200}
              height={600}
              className="post-image"
              priority
            />
            <div className="blog-post-overlay"></div>
            <div className="blog-post-title-overlay">
              <h1>{blog.title}</h1>
              <div className="blog-post-meta">
                {blog.category ? (
                  <span className="blog-post-category">{blog.category}</span>
                ) : null}

                {blog.publishedDate ? (
                  <span className="blog-post-date">
                    {formatDate(blog.publishedDate)}
                  </span>
                ) : null}

                {blog.author ? (
                  <span className="blog-post-author">Source: {blog.author}</span>
                ) : null}

                {blog.readTime ? (
                  <span className="blog-post-read-time">{blog.readTime}</span>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className="blog-post-content">
          <div className="container">
            <div
              className="blog-post-body"
              dangerouslySetInnerHTML={{
                __html: sanitizeBlogHtml(blog.content, blog.title),
              }}
            />
          </div>
        </div>
      </article>
    </div>
  );
}

// Generate static params for static generation
export async function generateStaticParams() {
  const blogs = await import("../../../data/blogs");
  return blogs.default.map((blog) => ({
    slug: blog.slug,
  }));
}

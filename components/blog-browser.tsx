"use client";
import { useState } from "react";
import { articles } from "@/lib/content";
import { BlogCard } from "./shared";
export function BlogBrowser() {
  const [category, setCategory] = useState("All Resources");
  const categories = [
    "All Resources",
    ...new Set(articles.map((a) => a.category)),
  ];
  const filteredArticles = articles.filter(
    (a) => category === "All Resources" || a.category === category,
  );
  return (
    <>
      <div className="blog-filters" aria-label="Filter articles">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
          >
            {c}
          </button>
        ))}
      </div>
      {filteredArticles.length > 0 ? (
        <div className="blog-grid">
          {filteredArticles.map((a, i) => (
            <BlogCard key={a.slug} article={a} index={i} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>New resources are on the way</h2>
          <p>We’re preparing helpful patient education articles. Please check back soon.</p>
        </div>
      )}
    </>
  );
}

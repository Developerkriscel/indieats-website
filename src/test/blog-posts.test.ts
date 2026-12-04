import { describe, expect, it } from "vitest";

import { BLOG_POSTS } from "@/data/indiato";

// The IndiEats Blog section must show six cards, laid out three per line.
describe("IndiEats Blog section", () => {
  it("has six posts so the grid fills two lines of three", () => {
    expect(BLOG_POSTS).toHaveLength(6);
    expect(new Set(BLOG_POSTS.map((post) => post.id)).size).toBe(6);
  });

  it("gives every post the fields the card renders", () => {
    for (const post of BLOG_POSTS) {
      expect(post.title.length).toBeGreaterThan(0);
      expect(post.category.length).toBeGreaterThan(0);
      expect(post.excerpt.length).toBeGreaterThan(0);
      expect(post.date.length).toBeGreaterThan(0);
      expect(post.readTime.length).toBeGreaterThan(0);
    }
  });
});

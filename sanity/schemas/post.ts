export default {
  name: "post", title: "Blog Post", type: "document",
  fields: [
    { name: "title", title: "Title", type: "string" },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title" } },
    { name: "excerpt", title: "Excerpt", type: "text" },
    { name: "cover", title: "Cover Image", type: "image" },
    { name: "publishedAt", title: "Published", type: "datetime" },
    { name: "category", title: "Category", type: "string" },
    { name: "body", title: "Body", type: "array", of: [{ type: "block" }, { type: "image" }] },
  ],
};

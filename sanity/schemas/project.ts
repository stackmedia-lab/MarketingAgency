export default {
  name: "project", title: "Project", type: "document",
  fields: [
    { name: "title", title: "Title", type: "string" },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title" } },
    { name: "client", title: "Client", type: "string" },
    { name: "year", title: "Year", type: "string" },
    { name: "category", title: "Category", type: "string" },
    { name: "cover", title: "Cover Image", type: "image" },
    { name: "summary", title: "Summary", type: "text" },
    { name: "body", title: "Body", type: "array", of: [{ type: "block" }, { type: "image" }] },
  ],
};

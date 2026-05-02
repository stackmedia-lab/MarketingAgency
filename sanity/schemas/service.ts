export default {
  name: "service", title: "Service", type: "document",
  fields: [
    { name: "title", title: "Title", type: "string" },
    { name: "number", title: "Number", type: "string" },
    { name: "summary", title: "Summary", type: "text" },
    { name: "features", title: "Features", type: "array", of: [{ type: "string" }] },
  ],
};

import { defineField, defineType } from "sanity";

const processGridSection = defineType({
  name: "processGridSection",
  title: "Process Grid Section",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
    }),
    defineField({
      name: "items",
      title: "Items",
      type: "array",
      of: [{ type: "textItem" }],
    }),
  ],
});

export default processGridSection;

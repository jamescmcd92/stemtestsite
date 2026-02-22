import { defineField, defineType } from "sanity";

const textGridSection = defineType({
  name: "textGridSection",
  title: "Text Grid Section",
  type: "object",
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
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

export default textGridSection;

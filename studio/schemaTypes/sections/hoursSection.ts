import { defineField, defineType } from "sanity";

const hoursSection = defineType({
  name: "hoursSection",
  title: "Hours Section",
  type: "object",
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
    }),
    defineField({
      name: "items",
      title: "Items",
      type: "array",
      of: [{ type: "hoursItem" }],
    }),
  ],
});

export default hoursSection;

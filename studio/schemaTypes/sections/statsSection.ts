import { defineField, defineType } from "sanity";

const statsSection = defineType({
  name: "statsSection",
  title: "Stats Section",
  type: "object",
  fields: [
    defineField({
      name: "variant",
      title: "Variant",
      type: "string",
      options: {
        list: [
          { title: "Sidebar", value: "sidebar" },
          { title: "Grid", value: "grid" },
        ],
      },
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "items",
      title: "Items",
      type: "array",
      of: [{ type: "statItem" }],
    }),
  ],
});

export default statsSection;

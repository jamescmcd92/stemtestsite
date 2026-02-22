import { defineField, defineType } from "sanity";

const openingsSection = defineType({
  name: "openingsSection",
  title: "Openings Section",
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
      of: [{ type: "roleItem" }],
    }),
  ],
});

export default openingsSection;

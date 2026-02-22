import { defineField, defineType } from "sanity";

const awardsSection = defineType({
  name: "awardsSection",
  title: "Awards Section",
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
      of: [{ type: "awardItem" }],
    }),
  ],
});

export default awardsSection;

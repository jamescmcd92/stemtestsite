import { defineField, defineType } from "sanity";

const factsSection = defineType({
  name: "factsSection",
  title: "Facts Section",
  type: "object",
  fields: [
    defineField({
      name: "items",
      title: "Items",
      type: "array",
      of: [{ type: "factItem" }],
    }),
  ],
});

export default factsSection;

import { defineField, defineType } from "sanity";

const factItem = defineType({
  name: "factItem",
  title: "Fact",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
    }),
    defineField({
      name: "value",
      title: "Value",
      type: "string",
    }),
  ],
});

export default factItem;

import { defineField, defineType } from "sanity";

const textItem = defineType({
  name: "textItem",
  title: "Text Item",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
    }),
    defineField({
      name: "text",
      title: "Text",
      type: "text",
    }),
  ],
});

export default textItem;

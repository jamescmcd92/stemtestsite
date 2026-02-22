import { defineField, defineType } from "sanity";

const cardItem = defineType({
  name: "cardItem",
  title: "Card Item",
  type: "object",
  fields: [
    defineField({
      name: "tag",
      title: "Tag",
      type: "string",
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "href",
      title: "Link",
      type: "string",
    }),
  ],
});

export default cardItem;

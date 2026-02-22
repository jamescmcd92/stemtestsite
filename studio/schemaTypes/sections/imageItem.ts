import { defineField, defineType } from "sanity";

const imageItem = defineType({
  name: "imageItem",
  title: "Image Item",
  type: "object",
  fields: [
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
    }),
  ],
});

export default imageItem;

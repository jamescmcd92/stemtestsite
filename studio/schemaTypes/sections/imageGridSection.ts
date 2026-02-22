import { defineField, defineType } from "sanity";

const imageGridSection = defineType({
  name: "imageGridSection",
  title: "Image Grid Section",
  type: "object",
  fields: [
    defineField({
      name: "columns",
      title: "Columns",
      type: "number",
      options: {
        list: [
          { title: "Two", value: 2 },
          { title: "Three", value: 3 },
        ],
      },
    }),
    defineField({
      name: "images",
      title: "Images",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
    }),
    defineField({
      name: "items",
      title: "Items",
      type: "array",
      of: [{ type: "imageItem" }],
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
    }),
  ],
});

export default imageGridSection;

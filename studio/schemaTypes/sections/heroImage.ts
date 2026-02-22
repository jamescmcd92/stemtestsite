import { defineField, defineType } from "sanity";

const heroImage = defineType({
  name: "heroImage",
  title: "Hero Image",
  type: "object",
  fields: [
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "alt",
      title: "Alt Text",
      type: "string",
    }),
    defineField({
      name: "placement",
      title: "Placement",
      type: "string",
      options: {
        list: [
          { title: "Left Top", value: "leftTop" },
          { title: "Right Top", value: "rightTop" },
          { title: "Left Bottom", value: "leftBottom" },
          { title: "Right Bottom", value: "rightBottom" },
          { title: "Center", value: "center" },
        ],
      },
    }),
  ],
});

export default heroImage;

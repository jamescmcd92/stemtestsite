import { defineField, defineType } from "sanity";

const profileSection = defineType({
  name: "profileSection",
  title: "Profile Section",
  type: "object",
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "person",
      title: "Person",
      type: "personItem",
    }),
  ],
});

export default profileSection;

import { defineField, defineType } from "sanity";

const peopleGridSection = defineType({
  name: "peopleGridSection",
  title: "People Grid Section",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
    }),
    defineField({
      name: "people",
      title: "People",
      type: "array",
      of: [{ type: "personItem" }],
    }),
  ],
});

export default peopleGridSection;

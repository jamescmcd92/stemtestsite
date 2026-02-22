import { defineField, defineType } from "sanity";

const awardItem = defineType({
  name: "awardItem",
  title: "Award",
  type: "object",
  fields: [
    defineField({
      name: "category",
      title: "Category",
      type: "string",
    }),
    defineField({
      name: "award",
      title: "Award",
      type: "string",
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "string",
    }),
  ],
});

export default awardItem;

import { defineField, defineType } from "sanity";

const cardsSection = defineType({
  name: "cardsSection",
  title: "Cards Section",
  type: "object",
  fields: [
    defineField({
      name: "items",
      title: "Items",
      type: "array",
      of: [{ type: "cardItem" }],
    }),
  ],
});

export default cardsSection;

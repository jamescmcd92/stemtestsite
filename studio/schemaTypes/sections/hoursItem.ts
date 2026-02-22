import { defineField, defineType } from "sanity";

const hoursItem = defineType({
  name: "hoursItem",
  title: "Hours Item",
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

export default hoursItem;

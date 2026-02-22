import { defineField, defineType } from "sanity";

const roleItem = defineType({
  name: "roleItem",
  title: "Role",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
    }),
  ],
});

export default roleItem;

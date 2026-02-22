import { defineField, defineType } from "sanity";

const homePage = defineType({
  name: "homePage",
  title: "Home",
  type: "document",
  initialValue: {
    title: "Home",
  },
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
    }),
    defineField({
      name: "sections",
      title: "Sections",
      type: "array",
      of: [
        { type: "heroSection" },
        { type: "splitSection" },
        { type: "listSection" },
        { type: "textGridSection" },
        { type: "factsSection" },
        { type: "imageGridSection" },
        { type: "statsSection" },
        { type: "cardsSection" },
        { type: "peopleGridSection" },
        { type: "openingsSection" },
        { type: "contactSection" },
        { type: "hoursSection" },
        { type: "profileSection" },
        { type: "caseCarouselSection" },
        { type: "processGridSection" },
        { type: "awardsSection" },
        { type: "richTextSection" },
      ],
    }),
  ],
  preview: {
    prepare: () => ({
      title: "Home",
    }),
  },
});

export default homePage;

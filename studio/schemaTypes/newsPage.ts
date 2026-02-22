import { defineField, defineType } from "sanity";

const newsPage = defineType({
  name: "newsPage",
  title: "Aktuelt",
  type: "document",
  initialValue: {
    title: "Aktuelt",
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
      title: "Aktuelt",
    }),
  },
});

export default newsPage;

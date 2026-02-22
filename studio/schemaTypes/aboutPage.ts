import { defineField, defineType } from "sanity";

const aboutPage = defineType({
  name: "aboutPage",
  title: "Om oss",
  type: "document",
  initialValue: {
    title: "Om oss",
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
      title: "Om oss",
    }),
  },
});

export default aboutPage;

import type { StructureResolver } from "sanity/structure";

export const singletonTypes = [
  "homePage",
  "servicesPage",
  "aboutPage",
  "newsPage",
  "careersPage",
  "contactPage",
  "siteSettings",
];

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Home")
        .id("homePage")
        .child(S.editor().schemaType("homePage").documentId("homePage")),
      S.listItem()
        .title("Tjenester")
        .id("servicesPage")
        .child(S.editor().schemaType("servicesPage").documentId("servicesPage")),
      S.listItem()
        .title("Arbeider")
        .child(S.documentTypeList("case").title("Arbeider")),
      S.listItem()
        .title("Om oss")
        .id("aboutPage")
        .child(S.editor().schemaType("aboutPage").documentId("aboutPage")),
      S.listItem()
        .title("Aktuelt")
        .id("newsPage")
        .child(S.editor().schemaType("newsPage").documentId("newsPage")),
      S.listItem()
        .title("Karriere")
        .id("careersPage")
        .child(S.editor().schemaType("careersPage").documentId("careersPage")),
      S.listItem()
        .title("Kontakt")
        .id("contactPage")
        .child(S.editor().schemaType("contactPage").documentId("contactPage")),
      S.listItem()
        .title("Site Settings")
        .id("siteSettings")
        .child(S.editor().schemaType("siteSettings").documentId("siteSettings")),
    ]);

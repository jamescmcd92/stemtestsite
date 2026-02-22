import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";

import { schemaTypes } from "./schemaTypes";
import { singletonTypes, structure } from "./structure";

export default defineConfig({
  name: "default",
  title: "Stem Site",

  projectId: "5rt98zo3",
  dataset: "production",

  plugins: [structureTool({ structure }), visionTool()],

  schema: {
    types: schemaTypes,
  },

  document: {
    newDocumentOptions: (prev) =>
      prev.filter(
        (templateItem) => !singletonTypes.includes(templateItem.templateId)
      ),
  },
});

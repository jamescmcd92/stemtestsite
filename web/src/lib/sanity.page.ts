import { sanityClient } from "@/src/lib/sanity.client";

const sectionProjection = `
  ...,
  image{..., "url": asset->url},
  mainImage{..., "url": asset->url},
  images[]{..., "url": asset->url, image{..., "url": asset->url}},
  items[]{..., image{..., "url": asset->url}},
  people[]{..., image{..., "url": asset->url}},
  person{..., image{..., "url": asset->url}},
  contactCard{...}
`;

const pageQuery = `*[_type == $type][0]{
  title,
  sections[]{${sectionProjection}}
}`;

export type PageData = {
  title?: string;
  sections?: Array<Record<string, unknown>>;
};

export async function getPageData(type: string) {
  return sanityClient.fetch<PageData>(pageQuery, { type }, { cache: "no-store" });
}

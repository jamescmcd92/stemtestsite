import { PortableText } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";
import { notFound } from "next/navigation";

import { sanityClient } from "@/src/lib/sanity.client";

type CaseDetail = {
  title: string;
  intro?: string;
  body?: PortableTextBlock[];
};

export default async function CaseDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const data = await sanityClient.fetch<CaseDetail>(
    `*[_type == "case" && slug.current == $slug][0] {
      title,
      intro,
      body
    }`,
    { slug: params.slug },
    { cache: "no-store" }
  );

  if (!data) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold text-black">{data.title}</h1>
      {data.intro ? <p className="mt-4 text-lg">{data.intro}</p> : null}
      {data.body ? (
        <div className="mt-8 text-zinc-800">
          <PortableText value={data.body} />
        </div>
      ) : null}
    </main>
  );
}

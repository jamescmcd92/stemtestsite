import CaseCard from "@/app/components/CaseCard";
import Container from "@/app/components/Container";
import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import Section from "@/app/components/Section";
import { sanityClient } from "@/src/lib/sanity.client";

type CaseItem = {
  title: string;
  slug?: string | null;
  intro?: string;
  tags?: string[];
  coverImage?: {
    asset?: {
      _ref?: string;
    };
  };
};

type CaseWithSlug = CaseItem & { slug: string };

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

const query = `*[_type=="case"] | order(_createdAt desc){ title, "slug": slug.current, intro, tags, coverImage }`;

function buildImageUrl(coverImage?: CaseItem["coverImage"]) {
  const ref = coverImage?.asset?._ref;

  if (!ref || !projectId || !dataset) {
    return null;
  }

  const parts = ref.split("-");
  if (parts.length < 4 || parts[0] !== "image") {
    return null;
  }

  const format = parts[parts.length - 1];
  const size = parts[parts.length - 2];
  const id = parts.slice(1, -2).join("-");

  if (!id || !size || !format) {
    return null;
  }

  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${id}-${size}.${format}`;
}

function hasSlug(caseItem: CaseItem): caseItem is CaseWithSlug {
  return Boolean(caseItem.slug);
}

export default async function CasesPage() {
  const cases = await sanityClient.fetch<CaseItem[]>(query, {}, { cache: "no-store" });
  const caseItems = cases.filter(hasSlug);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Section className="pt-6">
          <Container>
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.2em] text-stem-muted">
                Arbeider
              </p>
              <h1 className="mt-4 text-3xl font-semibold text-stem-text md:text-4xl">
                Vi loser forretningsutfordringer gjennom strategi.
              </h1>
              <p className="mt-4 text-lg text-stem-muted">
                Utvalgte prosjekter som viser hvordan vi bygger merkevarer og
                kommunikasjon som virker.
              </p>
            </div>
          </Container>
        </Section>

        <Section className="pt-0">
          <Container>
            <div className="grid gap-10 md:grid-cols-2">
              {caseItems.map((caseItem) => (
                <CaseCard
                  key={caseItem.slug}
                  title={caseItem.title}
                  tag={caseItem.tags?.[0] ?? "Case"}
                  imageSrc={buildImageUrl(caseItem.coverImage)}
                  href={`/cases/${caseItem.slug}`}
                />
              ))}
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}

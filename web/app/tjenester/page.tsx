import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import PageSections from "@/app/components/PageSections";
import type { SectionData } from "@/app/components/PageSections";
import { getPageData } from "@/src/lib/sanity.page";

export default async function ServicesPage() {
  const page = await getPageData("servicesPage");

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {page?.sections ? (
          <PageSections sections={page.sections as SectionData[]} />
        ) : null}
      </main>
      <Footer />
    </div>
  );
}

import Container from "@/app/components/Container";

const footerColumns = [
  {
    title: "Stem",
    links: ["Om oss", "Arbeider", "Kontakt"],
  },
  {
    title: "Tjenester",
    links: ["Strategi", "Merkevare", "Innhold"],
  },
  {
    title: "Folg oss",
    links: ["LinkedIn", "Instagram", "Nyhetsbrev"],
  },
];

export default function Footer() {
  return (
    <footer id="kontakt" className="mt-24 bg-stem-dark text-stem-bg">
      <Container className="py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <p className="text-lg font-semibold">Vi forer mennesker</p>
            <p className="text-sm text-stem-bg/80">
              Vi loser forretningsutfordringer gjennom strategi,
              merkevarebygging og markedsforing.
            </p>
          </div>
          {footerColumns.map((column) => (
            <div key={column.title}>
              <p className="text-sm font-semibold uppercase tracking-wide">
                {column.title}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-stem-bg/80">
                {column.links.map((link) => (
                  <li key={link}>{link}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap gap-6 text-4xl font-semibold tracking-tight text-stem-bg/60">
          {Array.from({ length: 5 }).map((_, index) => (
            <span key={index}>Stem</span>
          ))}
        </div>
      </Container>
    </footer>
  );
}

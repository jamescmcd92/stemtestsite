import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { createClient } from "@sanity/client";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectId =
  process.env.SANITY_STUDIO_PROJECT_ID ||
  process.env.SANITY_PROJECT_ID ||
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ||
  "5rt98zo3";
const dataset =
  process.env.SANITY_STUDIO_DATASET ||
  process.env.SANITY_DATASET ||
  process.env.NEXT_PUBLIC_SANITY_DATASET ||
  "production";
const token = process.env.SANITY_API_TOKEN;

if (!token) {
  throw new Error(
    "SANITY_API_TOKEN is required to upload images and create documents."
  );
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-02-20",
  token,
  useCdn: false,
});

const designDir = path.resolve(__dirname, "../../web/public/design");
const imageCache = new Map();

const key = () => crypto.randomUUID();

const paragraph = (text) => ({
  _type: "block",
  _key: key(),
  style: "normal",
  children: [
    {
      _type: "span",
      _key: key(),
      text,
    },
  ],
});

const headingBlock = (text, style = "h3") => ({
  _type: "block",
  _key: key(),
  style,
  children: [
    {
      _type: "span",
      _key: key(),
      text,
    },
  ],
});

const pt = (texts) => {
  const paragraphs = Array.isArray(texts) ? texts : [texts];
  return paragraphs.map((text) => paragraph(text));
};

async function uploadImage(filename) {
  if (imageCache.has(filename)) {
    return imageCache.get(filename);
  }

  const filePath = path.join(designDir, filename);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Image not found: ${filePath}`);
  }

  const asset = await client.assets.upload(
    "image",
    fs.createReadStream(filePath),
    {
      filename,
    }
  );

  imageCache.set(filename, asset._id);
  return asset._id;
}

async function imageRef(filename) {
  if (!filename) return null;
  const assetId = await uploadImage(filename);
  return {
    _type: "image",
    asset: {
      _type: "reference",
      _ref: assetId,
    },
  };
}

async function buildHeroImages(images) {
  return Promise.all(
    images.map(async (image) => ({
      _type: "heroImage",
      _key: key(),
      placement: image.placement,
      alt: image.alt,
      image: await imageRef(image.file),
    }))
  );
}

async function seedPages() {
  const homePage = {
    _id: "homePage",
    _type: "homePage",
    title: "Home",
    sections: [
      {
        _type: "heroSection",
        _key: key(),
        layout: "centered",
        heading: "Vi forer mennesker og merkevarer naermere hverandre.",
        images: await buildHeroImages([
          {
            file: "Miljobilder_stem_redigert-2.jpg",
            alt: "Stem tjenester",
            placement: "leftTop",
          },
          {
            file: "Miljobilder_stem_redigert-1.jpg",
            alt: "Stem om oss",
            placement: "rightTop",
          },
          {
            file: "Miljobilder_stem_redigert-3.jpg",
            alt: "Stem kontakt",
            placement: "leftBottom",
          },
          {
            file: "Miljobilder_stem_redigert-4.jpg",
            alt: "Stem artikkel",
            placement: "rightBottom",
          },
        ]),
      },
      {
        _type: "splitSection",
        _key: key(),
        theme: "dark",
        heading:
          "Vi loser forretningsutfordringer gjennom strategi, merkevarebygging og markedsforing.",
        body: pt(
          "I Stem drives vi av a skape autentisk, kreativ og innsiktsdrevet kommunikasjon som forer mennesker og merkevarer naermere hverandre."
        ),
        image: await imageRef("Miljobilder_stem_redigert-4.jpg"),
        imagePosition: "right",
      },
      {
        _type: "listSection",
        _key: key(),
        layout: "split",
        style: "accordion",
        heading:
          "Vi loser forretningsutfordringer gjennom strategi og markedsforing.",
        body: pt(
          "Vi jobber tett pa tvers av innsikt, kreativitet og teknologi. Dette gir skreddersydde lop for merkevarer som vil vokse."
        ),
        items: [
          "Innsikt og analyse",
          "Strategi og posisjonering",
          "Nettsider og digitale losninger",
          "Fundraising",
          "DM og responsutlosende kommunikasjon",
          "Kampanjer",
          "Finansielle rapporter og ESG",
        ],
      },
      {
        _type: "caseCarouselSection",
        _key: key(),
        eyebrow: "Utvalgte caser",
        heading: "Engasjerende og energisk identitet for en fornybar fremtid",
        ctaLabel: "Se alle",
        ctaHref: "/cases",
        items: [
          {
            _type: "cardItem",
            tag: "Case",
            title: "Identitet for en fornybar fremtid",
            image: await imageRef("Miljobilder_stem_redigert-7.jpg"),
          },
          {
            _type: "cardItem",
            tag: "Case",
            title: "Kommunikasjon som forener mennesker",
            image: await imageRef("Miljobilder_stem_redigert-5.jpg"),
          },
          {
            _type: "cardItem",
            tag: "Case",
            title: "Strategisk markedsforing i nye kanaler",
            image: await imageRef("Miljobilder_stem_redigert-6.jpg"),
          },
        ],
      },
      {
        _type: "splitSection",
        _key: key(),
        theme: "accent",
        eyebrow: "Vi hjelper deg",
        heading: "Vi hjelper deg med alt du trenger for a bygge en sterk merkevare",
        body: pt(
          "En god merkevare bygger tillit. Vi skaper strategi, innhold og design som gir effekt."
        ),
        image: await imageRef("Miljobilder_stem_redigert-3.jpg"),
        imagePosition: "right",
      },
    ],
  };

  const servicesPage = {
    _id: "servicesPage",
    _type: "servicesPage",
    title: "Tjenester",
    sections: [
      {
        _type: "heroSection",
        _key: key(),
        layout: "split",
        kicker: "Tjenester",
        heading:
          "Vi loser forretningsutfordringer gjennom strategi, merkevarebygging og markedsforing.",
        body: pt(
          "Vi drives av innsikt, kreativitet og samarbeid for a skape autentisk kommunikasjon som forer mennesker og merkevarer naermere hverandre."
        ),
        images: await buildHeroImages([
          {
            file: "Miljobilder_stem_redigert-1.jpg",
            alt: "Stem om oss",
            placement: "rightTop",
          },
          {
            file: "Miljobilder_stem_redigert-2.jpg",
            alt: "Stem tjenester",
            placement: "leftBottom",
          },
          {
            file: "Miljobilder_stem_redigert-4.jpg",
            alt: "Stem artikkel",
            placement: "rightBottom",
          },
        ]),
      },
      {
        _type: "richTextSection",
        _key: key(),
        heading: "Kraft og inspirasjon til morgendagens virksomheter",
        body: pt([
          "Vi hjelper virksomheter med a se muligheter, skape innsikt og utvikle strategier som bygger varige relasjoner.",
          "Vi kombinerer strategi, kreativitet og teknologi for a gi merkevarer tydelige stemmer i et komplekst landskap.",
        ]),
      },
      {
        _type: "listSection",
        _key: key(),
        layout: "stacked",
        style: "numbered",
        heading: "Tjenester",
        items: [
          "Innsikt og analyse",
          "Strategi og posisjonering",
          "Nettsider og digitale losninger",
          "Fundraising",
          "DM og responsutlosende kommunikasjon",
          "Kampanjer",
          "Finansielle rapporter og ESG",
        ],
      },
      {
        _type: "imageGridSection",
        _key: key(),
        columns: 2,
        images: [
          await imageRef("Miljobilder_stem_redigert-5.jpg"),
          await imageRef("Miljobilder_stem_redigert-6.jpg"),
        ],
      },
      {
        _type: "profileSection",
        _key: key(),
        eyebrow: "Ta kontakt om du vil vite mer om hva vi kan hjelpe med",
        heading: "Vi hjelper deg med strategi, kommunikasjon og design.",
        body: pt(
          "Vil du ha en partner som ser helheten? Vi skaper konsepter som gir effekt."
        ),
        person: {
          _type: "personItem",
          name: "Bjorn Karterud",
          role: "Seniorradgiver",
          contactLines: ["bjorn@stem.no", "+47 412 45 280"],
          image: await imageRef("Miljobilder_stem_redigert-3.jpg"),
        },
      },
      {
        _type: "caseCarouselSection",
        _key: key(),
        eyebrow: "Utvalgte caser",
        heading: "Engasjerende og energisk identitet for en fornybar fremtid",
        ctaLabel: "Se alle",
        ctaHref: "/cases",
        items: [
          {
            _type: "cardItem",
            tag: "Case",
            title: "Identitet for en fornybar fremtid",
            image: await imageRef("Miljobilder_stem_redigert-7.jpg"),
          },
          {
            _type: "cardItem",
            tag: "Case",
            title: "Kommunikasjon som forener mennesker",
            image: await imageRef("Miljobilder_stem_redigert-5.jpg"),
          },
          {
            _type: "cardItem",
            tag: "Case",
            title: "Strategisk markedsforing i nye kanaler",
            image: await imageRef("Miljobilder_stem_redigert-6.jpg"),
          },
        ],
      },
      {
        _type: "splitSection",
        _key: key(),
        theme: "accent",
        eyebrow: "Vi hjelper deg",
        heading: "Vi hjelper deg med alt du trenger for a bygge en sterk merkevare",
        body: pt(
          "En god merkevare bygger tillit. Vi skaper strategi, innhold og design som gir effekt."
        ),
        image: await imageRef("Miljobilder_stem_redigert-3.jpg"),
        imagePosition: "right",
      },
    ],
  };

  const aboutPage = {
    _id: "aboutPage",
    _type: "aboutPage",
    title: "Om oss",
    sections: [
      {
        _type: "heroSection",
        _key: key(),
        layout: "centered",
        heading:
          "Vi loser forretningsutfordringer gjennom strategi, merkevarebygging og markedsforing. I Stem drives vi av a skape autentisk, kreativ og innsiktsdrevet kommunikasjon som forer mennesker og merkevarer naermere hverandre.",
        images: await buildHeroImages([
          {
            file: "Miljobilder_stem_redigert-3.jpg",
            alt: "Stem kontakt",
            placement: "leftBottom",
          },
          {
            file: "Miljobilder_stem_redigert-2.jpg",
            alt: "Stem tjenester",
            placement: "rightTop",
          },
          {
            file: "Miljobilder_stem_redigert-1.jpg",
            alt: "Stem om oss",
            placement: "center",
          },
        ]),
      },
      {
        _type: "richTextSection",
        _key: key(),
        heading: "Kraft og inspirasjon til morgendagens virksomheter",
        body: pt([
          "Vi hjelper virksomheter med a se muligheter, skape innsikt og utvikle strategier som bygger varige relasjoner.",
          "Vi bygger for fremtiden ved a kombinere innsikt og kreativitet pa tvers av disipliner.",
        ]),
        ctaLabel: "Utforsk tjenester",
        ctaHref: "/tjenester",
      },
      {
        _type: "processGridSection",
        _key: key(),
        heading: "Prosesser",
        items: [
          {
            _type: "textItem",
            title: "Prosess",
            text: "Vi kartlegger behov og setter felles mal og retning.",
          },
          {
            _type: "textItem",
            title: "Conceptualization",
            text: "Vi utvikler ideer og konsepter med tydelig merkevarekjerne.",
          },
          {
            _type: "textItem",
            title: "Implementation",
            text: "Vi realiserer uttrykk, kanaler og kampanjer i samarbeid.",
          },
          {
            _type: "textItem",
            title: "Strategies",
            text: "Vi sikrer fremdrift og effekt gjennom langsiktige strategier.",
          },
        ],
      },
      {
        _type: "imageGridSection",
        _key: key(),
        columns: 2,
        images: [
          await imageRef("Miljobilder_stem_redigert-5.jpg"),
          await imageRef("Miljobilder_stem_redigert-6.jpg"),
        ],
      },
      {
        _type: "awardsSection",
        _key: key(),
        heading:
          "Vare priser er et resultat av mange fantastiske mennesker, her er noen utvalgte.",
        items: [
          { _type: "awardItem", category: "Gull", award: "Beste digitale arsrapport", year: "2024" },
          { _type: "awardItem", category: "Gull", award: "Beste digitale arsrapport", year: "2023" },
          { _type: "awardItem", category: "Bronse", award: "Beste digitale arsrapport", year: "2022" },
          { _type: "awardItem", category: "Gull", award: "Beste digitale arsrapport", year: "2021" },
          { _type: "awardItem", category: "Sølv", award: "Beste digitale arsrapport", year: "2020" },
          { _type: "awardItem", category: "Gull", award: "Beste digitale arsrapport", year: "2019" },
        ],
      },
      {
        _type: "profileSection",
        _key: key(),
        eyebrow: "Ta kontakt om du vil vite mer om hva vi kan hjelpe med",
        heading: "Vi hjelper deg med strategi, kommunikasjon og design.",
        body: pt("Vi tar gjerne en prat om merkevare og vekstmuligheter."),
        person: {
          _type: "personItem",
          name: "Bjorn Karterud",
          role: "Seniorradgiver",
          contactLines: ["bjorn@stem.no", "+47 412 45 280"],
          image: await imageRef("Miljobilder_stem_redigert-3.jpg"),
        },
      },
      {
        _type: "splitSection",
        _key: key(),
        theme: "accent",
        eyebrow: "Vi hjelper deg",
        heading: "Vi hjelper deg med alt du trenger for a bygge en sterk merkevare",
        body: pt(
          "En god merkevare bygger tillit. Vi skaper strategi, innhold og design som gir effekt."
        ),
        image: await imageRef("Miljobilder_stem_redigert-3.jpg"),
        imagePosition: "right",
      },
    ],
  };

  const newsPage = {
    _id: "newsPage",
    _type: "newsPage",
    title: "Aktuelt",
    sections: [
      {
        _type: "heroSection",
        _key: key(),
        layout: "stacked",
        kicker: "26.04",
        heading:
          "Strategisk kommunikasjon for en ledende impact-investor",
        body: pt(
          "Hvordan laerer du best? Det sporsmalet sto ikke i breifen da vi gikk i gang med a utvikle et digitalt vitensenter om hjernen sammen med Hjerneradet."
        ),
        mainImage: await imageRef("Miljobilder_stem_redigert-4.jpg"),
      },
      {
        _type: "richTextSection",
        _key: key(),
        body: [
          headingBlock("Hvordan laerer du best?", "h3"),
          paragraph(
            "Hvordan laerer du best? Det sporsmalet sto ikke i breifen da vi gikk i gang med a utvikle et digitalt vitensenter om hjernen sammen med Hjerneradet - men vi stilte oss det likevel."
          ),
          headingBlock("Laering starter med oppmerksomhet", "h3"),
          paragraph(
            "Hjernen er full av prosesser vi sjelden legger merke til. Vi ma skape ro og fokus for a slippe inn ny kunnskap."
          ),
          headingBlock("Sansene former spor", "h3"),
          paragraph(
            "Hjernen din bruker sanser som veivisere. Det som oppleves sterkt, blir lettere husket."
          ),
          headingBlock("Det kroppen gjor, husker hodet bedre", "h3"),
          paragraph(
            "Naer vi deltar aktivt, lagres informasjonen pa en annen mate. Det er derfor interaksjon gir effekt."
          ),
          headingBlock("Sma valg - stor effekt", "h3"),
          paragraph(
            "Smartere grep i kommunikasjonen skaper tydeligere retning og bedre resultater."
          ),
        ],
      },
      {
        _type: "statsSection",
        _key: key(),
        variant: "grid",
        items: [
          { _type: "statItem", label: "Apningstakere abonnenter", value: "150%" },
          { _type: "statItem", label: "Okning i kunder", value: "64%" },
          { _type: "statItem", label: "Klikkfrekvens", value: "175%" },
          { _type: "statItem", label: "Okning i trafikk", value: "150%" },
        ],
      },
      {
        _type: "imageGridSection",
        _key: key(),
        columns: 2,
        items: [
          {
            _type: "imageItem",
            image: await imageRef("Miljobilder_stem_redigert-5.jpg"),
            caption: "Kickoff og workshoper gjennom hele lopet.",
          },
          {
            _type: "imageItem",
            image: await imageRef("Miljobilder_stem_redigert-6.jpg"),
            caption: "Teamet samlet for lansering.",
          },
        ],
      },
      {
        _type: "profileSection",
        _key: key(),
        eyebrow: "Ta kontakt om du vil vite mer om hva vi kan hjelpe med",
        heading: "Vi hjelper deg med strategi, innhold og design.",
        body: pt("Vi tar gjerne en prat om nye prosjekter."),
        person: {
          _type: "personItem",
          name: "Bjorn Karterud",
          role: "Seniorradgiver",
          contactLines: ["bjorn@stem.no", "+47 412 45 280"],
          image: await imageRef("Miljobilder_stem_redigert-3.jpg"),
        },
      },
      {
        _type: "cardsSection",
        _key: key(),
        items: [
          {
            _type: "cardItem",
            tag: "Now Hiring",
            title: "Vi soker prosjektleder",
            description:
              "Har du erfaring med komplekse leveranser og gode kundeopplevelser?",
            image: await imageRef("Miljobilder_stem_redigert-7.jpg"),
          },
          {
            _type: "cardItem",
            tag: "Case",
            title: "Verdens storste digitale vitensenter om hjernen?",
            description:
              "Hvordan skape en helhetlig opplevelse som engasjerer og forklarer?",
            image: await imageRef("Miljobilder_stem_redigert-1.jpg"),
          },
        ],
      },
    ],
  };

  const careersPage = {
    _id: "careersPage",
    _type: "careersPage",
    title: "Karriere",
    sections: [
      {
        _type: "heroSection",
        _key: key(),
        layout: "split",
        kicker: "Karriere",
        heading: "Bli med a forme historier som bygger relasjoner.",
        body: pt(
          "Vi er alltid pa jakt etter dyktige mennesker som vil skape ekte forbindelser mellom merkevarer og mennesker."
        ),
        images: await buildHeroImages([
          {
            file: "Miljobilder_stem_redigert-6.jpg",
            alt: "Stem kontor",
            placement: "rightTop",
          },
          {
            file: "Miljobilder_stem_redigert-3.jpg",
            alt: "Stem team",
            placement: "leftBottom",
          },
          {
            file: "Miljobilder_stem_redigert-2.jpg",
            alt: "Stem tjenester",
            placement: "rightBottom",
          },
        ]),
      },
      {
        _type: "openingsSection",
        _key: key(),
        heading: "Ledige stillinger",
        items: [
          { _type: "roleItem", title: "Seniorradgiver", location: "Oslo" },
          { _type: "roleItem", title: "Prosjektleder", location: "Oslo" },
          { _type: "roleItem", title: "Strategisk designer", location: "Hybrid" },
          { _type: "roleItem", title: "Innholdsprodusent", location: "Oslo" },
        ],
      },
      {
        _type: "textGridSection",
        _key: key(),
        items: [
          {
            _type: "textItem",
            title: "Fleksibel hverdag",
            text: "Vi tilpasser arbeidsdagene etter prosjekt og livssituasjon.",
          },
          {
            _type: "textItem",
            title: "Sterkt fagmiljo",
            text: "Vi deler kunnskap og jobber tett pa tvers av disipliner.",
          },
          {
            _type: "textItem",
            title: "Meningsfulle prosjekter",
            text: "Vi velger kunder som vil skape positive endringer.",
          },
        ],
      },
      {
        _type: "splitSection",
        _key: key(),
        theme: "accent",
        eyebrow: "Klar for neste steg?",
        heading: "Send oss noen ord om deg selv og hva du vil jobbe med.",
        body: pt(
          "Vi vurderer soknader fortlopende og tar kontakt sa snart vi kan."
        ),
        image: await imageRef("Miljobilder_stem_redigert-1.jpg"),
        imagePosition: "right",
      },
    ],
  };

  const contactPage = {
    _id: "contactPage",
    _type: "contactPage",
    title: "Kontakt",
    sections: [
      {
        _type: "contactSection",
        _key: key(),
        kicker: "Kontakt",
        heading:
          "Hos Stem finner du mennesker som liker a stille sporsmal, dele ideer og skape losninger sammen.",
        body: pt(
          "Vi tror pa a bygge relasjoner - ikke bare kampanjer."
        ),
        contactCard: {
          _type: "contactCard",
          title: "Kontakt oss",
          email: "post@stem.no",
          phone: "+47 22 10 22 10",
          addressLines: ["Karl Johans gate 12", "Oslo, Norge"],
        },
      },
      {
        _type: "peopleGridSection",
        _key: key(),
        heading: "Team",
        people: [
          {
            _type: "personItem",
            name: "Kaja Gulsvik",
            role: "Byradgiver",
            contactLines: ["kaja@stem.no", "+47 401 22 909"],
            image: await imageRef("Miljobilder_stem_redigert-3.jpg"),
          },
          {
            _type: "personItem",
            name: "Kjell-Petter Olsen",
            role: "Leder for strategi og merkevarebygging",
            contactLines: ["kjell@stem.no", "+47 414 81 240"],
            image: await imageRef("Miljobilder_stem_redigert-5.jpg"),
          },
          {
            _type: "personItem",
            name: "Kaja Gulsvik",
            role: "Byradgiver",
            contactLines: ["kaja@stem.no", "+47 401 22 909"],
            image: await imageRef("Miljobilder_stem_redigert-3.jpg"),
          },
          {
            _type: "personItem",
            name: "Kjell-Petter Olsen",
            role: "Leder for strategi og merkevarebygging",
            contactLines: ["kjell@stem.no", "+47 414 81 240"],
            image: await imageRef("Miljobilder_stem_redigert-5.jpg"),
          },
          {
            _type: "personItem",
            name: "Kaja Gulsvik",
            role: "Byradgiver",
            contactLines: ["kaja@stem.no", "+47 401 22 909"],
            image: await imageRef("Miljobilder_stem_redigert-3.jpg"),
          },
          {
            _type: "personItem",
            name: "Kjell-Petter Olsen",
            role: "Leder for strategi og merkevarebygging",
            contactLines: ["kjell@stem.no", "+47 414 81 240"],
            image: await imageRef("Miljobilder_stem_redigert-5.jpg"),
          },
          {
            _type: "personItem",
            name: "Kaja Gulsvik",
            role: "Byradgiver",
            contactLines: ["kaja@stem.no", "+47 401 22 909"],
            image: await imageRef("Miljobilder_stem_redigert-3.jpg"),
          },
          {
            _type: "personItem",
            name: "Kjell-Petter Olsen",
            role: "Leder for strategi og merkevarebygging",
            contactLines: ["kjell@stem.no", "+47 414 81 240"],
            image: await imageRef("Miljobilder_stem_redigert-5.jpg"),
          },
        ],
      },
      {
        _type: "listSection",
        _key: key(),
        layout: "split",
        style: "accordion",
        heading:
          "Vi er strateger, designere, utviklere og radgivere som brenner for a skape kommunikasjon med mening.",
        body: pt("Se vare ledige stillinger her."),
        items: ["Prosjektleder", "Digital designer", "Full stack utvikler"],
      },
      {
        _type: "caseCarouselSection",
        _key: key(),
        eyebrow: "Utvalgte caser",
        heading: "Engasjerende og energisk identitet for en fornybar fremtid",
        ctaLabel: "Se alle",
        ctaHref: "/cases",
        items: [
          {
            _type: "cardItem",
            tag: "Case",
            title: "Identitet for en fornybar fremtid",
            image: await imageRef("Miljobilder_stem_redigert-7.jpg"),
          },
          {
            _type: "cardItem",
            tag: "Case",
            title: "Kommunikasjon som forener mennesker",
            image: await imageRef("Miljobilder_stem_redigert-5.jpg"),
          },
          {
            _type: "cardItem",
            tag: "Case",
            title: "Strategisk markedsforing i nye kanaler",
            image: await imageRef("Miljobilder_stem_redigert-6.jpg"),
          },
        ],
      },
      {
        _type: "splitSection",
        _key: key(),
        theme: "accent",
        eyebrow: "Vi hjelper deg",
        heading: "Vi hjelper deg med alt du trenger for a bygge en sterk merkevare",
        body: pt(
          "En god merkevare bygger tillit. Vi skaper strategi, innhold og design som gir effekt."
        ),
        image: await imageRef("Miljobilder_stem_redigert-3.jpg"),
        imagePosition: "right",
      },
    ],
  };

  const docs = [
    homePage,
    servicesPage,
    aboutPage,
    newsPage,
    careersPage,
    contactPage,
  ];

  for (const doc of docs) {
    await client.createOrReplace(doc);
    console.log(`Seeded ${doc._id}`);
  }
}

seedPages().catch((error) => {
  console.error(error);
  process.exit(1);
});

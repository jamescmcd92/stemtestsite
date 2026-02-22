import Image from "next/image";
import {
  PortableText,
  type PortableTextComponentProps,
  type PortableTextReactComponents,
} from "@portabletext/react";

import Container from "@/app/components/Container";
import Section from "@/app/components/Section";

export type SectionData = Record<string, any> & { _type: string; _key?: string };

type ImageLike = {
  url?: string;
  asset?: { url?: string };
};

type HeroImage = {
  image?: ImageLike;
  alt?: string;
  placement?: string;
};

const heroPlacementClasses: Record<string, string> = {
  leftTop:
    "absolute left-2 right-auto top-6 h-28 w-20 rounded-[8px] hover-soft shadow-md sm:left-0 sm:top-8 sm:h-40 sm:w-32 md:h-52 md:w-40",
  rightTop:
    "absolute right-2 left-auto top-4 h-28 w-20 rounded-[8px] hover-soft shadow-md sm:right-0 sm:top-0 sm:h-36 sm:w-32 md:h-48 md:w-40",
  leftBottom:
    "absolute left-4 right-auto bottom-6 h-28 w-20 rounded-[8px] hover-soft shadow-md sm:left-8 sm:bottom-10 sm:h-36 sm:w-32 md:h-48 md:w-40",
  rightBottom:
    "absolute right-4 left-auto bottom-8 h-28 w-20 rounded-[8px] hover-soft shadow-md sm:right-12 sm:bottom-16 sm:h-40 sm:w-32 md:h-52 md:w-40",
  center:
    "absolute left-1/2 top-20 h-32 w-24 -translate-x-1/2 rounded-[8px] hover-soft shadow-md sm:top-24 sm:h-40 sm:w-32 md:h-52 md:w-40",
};

const heroSplitClasses: Record<string, string> = {
  leftTop:
    "absolute left-2 right-auto top-6 h-28 w-20 rounded-[8px] hover-soft shadow-md sm:left-0 sm:top-8 sm:h-40 sm:w-32 md:h-52 md:w-40",
  rightTop:
    "absolute right-2 left-auto top-4 h-28 w-20 rounded-[8px] hover-soft shadow-md sm:right-0 sm:top-0 sm:h-36 sm:w-32 md:h-48 md:w-40",
  leftBottom:
    "absolute left-0 right-auto bottom-0 h-32 w-24 rounded-[8px] hover-soft shadow-md sm:h-44 sm:w-36 md:h-56 md:w-44",
  rightBottom:
    "absolute right-2 left-auto bottom-0 h-28 w-20 rounded-[8px] hover-soft shadow-md sm:right-6 sm:h-40 sm:w-32 md:h-48 md:w-40",
};

const buildPortableTextComponents = ({
  normalClass = "text-stem-muted",
  headingClass = "text-stem-text",
}: {
  normalClass?: string;
  headingClass?: string;
} = {}): Partial<PortableTextReactComponents> => ({
  block: {
    h2: ({ children }: PortableTextComponentProps<any>) => (
      <h2 className={`text-2xl font-semibold md:text-3xl ${headingClass}`}>
        {children}
      </h2>
    ),
    h3: ({ children }: PortableTextComponentProps<any>) => (
      <h3 className={`text-xl font-semibold ${headingClass}`}>{children}</h3>
    ),
    normal: ({ children }: PortableTextComponentProps<any>) => (
      <p className={`text-base leading-relaxed ${normalClass}`}>{children}</p>
    ),
  },
});

function getImageUrl(image?: ImageLike | null) {
  return image?.url || image?.asset?.url || null;
}

function ImageFrame({
  image,
  alt,
  className,
  sizes,
}: {
  image?: ImageLike | null;
  alt?: string;
  className: string;
  sizes: string;
}) {
  const url = getImageUrl(image);
  const isAbsolute = className.split(" ").includes("absolute");
  const positionClass = isAbsolute ? "" : "relative";

  return (
    <div className={`${positionClass} overflow-hidden ${className} hover-soft`}>
      {url ? (
        <Image
          src={url}
          alt={alt ?? ""}
          fill
          className="object-cover"
          sizes={sizes}
        />
      ) : (
        <div className="h-full w-full bg-stem-line/70" />
      )}
    </div>
  );
}

function renderHeroSection(section: SectionData) {
  const layout = section.layout ?? "centered";
  const images = (section.images ?? []) as HeroImage[];

  if (layout === "stacked") {
    return (
      <Section className="pt-6">
        <Container>
          <div className="max-w-3xl">
            {section.kicker ? (
              <p className="text-xs uppercase tracking-[0.2em] text-stem-muted">
                {section.kicker}
              </p>
            ) : null}
            {section.heading ? (
              <h1 className="mt-4 text-3xl font-semibold text-stem-text md:text-4xl">
                {section.heading}
              </h1>
            ) : null}
            {section.body ? (
              <div className="mt-4 text-lg text-stem-muted">
                <PortableText
                  value={section.body}
                  components={buildPortableTextComponents()}
                />
              </div>
            ) : null}
          </div>
          <div className="mt-10">
            <ImageFrame
              image={section.mainImage}
              alt={section.heading}
              className="h-72 rounded-[8px] hover-soft border border-stem-line md:h-96"
              sizes="(min-width: 1024px) 960px, 90vw"
            />
          </div>
        </Container>
      </Section>
    );
  }

  if (layout === "split") {
    return (
      <Section className="pt-6">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              {section.kicker ? (
                <p className="text-sm uppercase tracking-[0.2em] text-stem-muted">
                  {section.kicker}
                </p>
              ) : null}
              {section.heading ? (
                <h1 className="mt-4 text-3xl font-semibold text-stem-text md:text-4xl">
                  {section.heading}
                </h1>
              ) : null}
              {section.body ? (
                <div className="mt-4 text-lg text-stem-muted">
                  <PortableText
                    value={section.body}
                    components={buildPortableTextComponents()}
                  />
                </div>
              ) : null}
            </div>
            <div className="relative min-h-[320px]">
              {images.map((image, index) => {
                const placement =
                  image.placement ?? Object.keys(heroSplitClasses)[index];
                const className =
                  heroSplitClasses[placement] ?? heroSplitClasses.leftTop;
                const floatClass = `hero-float hero-float-${(index % 4) + 1}`;
                return (
                  <ImageFrame
                    key={image.alt ?? `${index}`}
                    image={image.image}
                    alt={image.alt}
                    className={`${className} ${floatClass}`}
                    sizes="(min-width: 1024px) 220px, 160px"
                  />
                );
              })}
            </div>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <Section className="pt-6">
      <Container>
        <div className="relative min-h-[520px] md:min-h-[600px]">
          {images.map((image, index) => {
            const placement =
              image.placement ?? Object.keys(heroPlacementClasses)[index];
            const className =
              heroPlacementClasses[placement] ?? heroPlacementClasses.leftTop;
            const floatClass = `hero-float hero-float-${(index % 4) + 1}`;
            return (
              <ImageFrame
                key={image.alt ?? `${index}`}
                image={image.image}
                alt={image.alt}
                className={`${className} ${floatClass}`}
                sizes="(min-width: 1024px) 220px, 160px"
              />
            );
          })}
          <div className="absolute inset-0 flex items-center justify-center px-6">
            <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center justify-center text-center">
              {section.kicker ? (
                <p className="text-xs uppercase tracking-[0.2em] text-stem-muted">
                  {section.kicker}
                </p>
              ) : null}
              {section.heading ? (
                <p className="text-3xl font-semibold leading-snug text-stem-text md:text-4xl">
                  {section.heading}
                </p>
              ) : null}
              {section.body ? (
                <div className="mt-4 text-lg text-stem-muted">
                  <PortableText
                    value={section.body}
                    components={buildPortableTextComponents()}
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function renderSplitSection(section: SectionData) {
  const theme = section.theme ?? "light";
  const isDark = theme === "dark";
  const isAccent = theme === "accent";
  const imageOnLeft = section.imagePosition === "left";

  const sectionClass = isDark ? "bg-stem-dark text-stem-bg" : "";
  const textColor = isDark ? "text-stem-bg/90" : "text-stem-muted";
  const headingColor = isDark ? "text-stem-bg" : "text-stem-text";
  const imageBorder = isDark ? "border-stem-bg/20" : "border-stem-line";

  const textBlock = (
    <div
      className={
        isAccent
          ? "rounded-[8px] hover-soft border border-stem-line bg-[#f6e5c6] p-8"
          : ""
      }
    >
      {section.eyebrow ? (
        <p className={`text-sm uppercase tracking-[0.2em] ${textColor}`}>
          {section.eyebrow}
        </p>
      ) : null}
      {section.heading ? (
        <h2 className={`mt-4 text-2xl font-semibold ${headingColor}`}>
          {section.heading}
        </h2>
      ) : null}
      {section.body ? (
        <div className={`mt-4 text-base ${textColor}`}>
          <PortableText
            value={section.body}
            components={buildPortableTextComponents({
              normalClass: isDark ? "text-stem-bg/90" : "text-stem-muted",
              headingClass: isDark ? "text-stem-bg" : "text-stem-text",
            })}
          />
        </div>
      ) : null}
    </div>
  );

  if (!section.image) {
    return (
      <Section className={sectionClass}>
        <Container className={isDark ? "py-20" : ""}>
          <div className="max-w-3xl">{textBlock}</div>
        </Container>
      </Section>
    );
  }

  const imageBlock = (
    <ImageFrame
      image={section.image}
      alt={section.heading}
      className={`min-h-[240px] rounded-[8px] hover-soft border ${imageBorder} md:min-h-[320px]`}
      sizes="(min-width: 1024px) 600px, 90vw"
    />
  );

  return (
    <Section className={sectionClass}>
      <Container className={isDark ? "py-20" : ""}>
        <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-center">
          {imageOnLeft ? imageBlock : textBlock}
          {imageOnLeft ? textBlock : imageBlock}
        </div>
      </Container>
    </Section>
  );
}

function renderListSection(section: SectionData) {
  const layout = section.layout ?? "split";
  const style = section.style ?? "default";

  const listItems = (section.items ?? []).map(
    (item: string, index: number) => {
      if (style === "numbered") {
        return (
          <div
            key={item}
            className="flex items-center justify-between border-b border-stem-line pb-3 last:border-b-0 last:pb-0"
          >
            <div className="flex items-center gap-4">
              <span className="text-xs text-stem-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </div>
            <span className="h-2.5 w-2.5 rounded-full bg-stem-line" />
          </div>
        );
      }

      const marker = style === "accordion" ? "+" : "+";

      return (
        <div
          key={item}
          className="flex items-center justify-between border-b border-stem-line pb-3 last:border-b-0 last:pb-0"
        >
          <span>{item}</span>
          <span className="text-stem-muted">{marker}</span>
        </div>
      );
    }
  );

  const textBlock = (
    <div>
      {section.eyebrow ? (
        <p className="text-sm uppercase tracking-[0.2em] text-stem-muted">
          {section.eyebrow}
        </p>
      ) : null}
      {section.heading ? (
        <h2 className="mt-4 text-3xl font-semibold text-stem-text">
          {section.heading}
        </h2>
      ) : null}
      {section.body ? (
        <div className="mt-4 text-lg text-stem-muted">
          <PortableText
            value={section.body}
            components={buildPortableTextComponents()}
          />
        </div>
      ) : null}
    </div>
  );

  const listBlock = (
    <div className="rounded-[8px] hover-soft border border-stem-line bg-white/70 p-6">
      <div className="space-y-4 text-sm font-medium text-stem-text">
        {listItems}
      </div>
    </div>
  );

  if (layout === "stacked") {
    return (
      <Section>
        <Container>
          {textBlock}
          <div className="mt-8">{listBlock}</div>
        </Container>
      </Section>
    );
  }

  return (
    <Section>
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
          {textBlock}
          {listBlock}
        </div>
      </Container>
    </Section>
  );
}

function renderTextGridSection(section: SectionData) {
  return (
    <Section>
      <Container>
        {section.eyebrow ? (
          <p className="text-sm uppercase tracking-[0.2em] text-stem-muted">
            {section.eyebrow}
          </p>
        ) : null}
        <div className="mt-6 grid gap-10 md:grid-cols-3">
          {(section.items ?? []).map((item: any) => (
            <div key={item.title ?? item._key}>
              <p className="text-sm uppercase tracking-[0.2em] text-stem-muted">
                {item.title}
              </p>
              <p className="mt-3 text-base text-stem-text">{item.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function renderFactsSection(section: SectionData) {
  return (
    <Section>
      <Container>
        <div className="rounded-[8px] hover-soft border border-stem-line bg-white/70 p-8">
          <div className="grid gap-6 md:grid-cols-3">
            {(section.items ?? []).map((item: any) => (
              <div key={item.label ?? item._key}>
                <p className="text-xs uppercase tracking-[0.2em] text-stem-muted">
                  {item.label}
                </p>
                <p className="mt-2 text-2xl font-semibold text-stem-text">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

function renderImageGridSection(section: SectionData) {
  const columns = section.columns === 2 ? "md:grid-cols-2" : "md:grid-cols-3";
  const items = section.items?.length
    ? section.items
    : (section.images ?? []).map((image: ImageLike) => ({ image }));

  return (
    <Section>
      <Container>
        <div className={`grid gap-6 ${columns}`}>
          {items.map((item: any, index: number) => (
            <div key={item?.image?.url ?? index}>
              <ImageFrame
                image={item.image}
                alt=""
                className="h-52 rounded-[8px] hover-soft border border-stem-line"
                sizes="(min-width: 1024px) 340px, 90vw"
              />
              {item.caption ? (
                <p className="mt-3 text-xs text-stem-muted">{item.caption}</p>
              ) : null}
            </div>
          ))}
        </div>
        {section.caption ? (
          <div className="mt-10 text-center text-sm text-stem-muted">
            {section.caption}
          </div>
        ) : null}
      </Container>
    </Section>
  );
}

function renderStatsSection(section: SectionData) {
  const variant = section.variant ?? "sidebar";

  if (variant === "grid") {
    return (
      <Section>
        <Container>
          <div className="grid gap-4 md:grid-cols-2">
            {(section.items ?? []).map((item: any, index: number) => (
              <div
                key={item.label ?? item._key}
                className={`rounded-[8px] hover-soft border border-stem-line px-5 py-4 ${
                  index < 2 ? "bg-[#d6d4c8]" : "bg-[#f3e2a8]"
                }`}
              >
                <p className="text-2xl font-semibold text-stem-text">
                  {item.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-stem-muted">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <Section>
      <Container>
        <div className="grid gap-8 md:grid-cols-[1.4fr_0.6fr]">
          <div className="space-y-6 text-stem-text">
            {section.body ? (
              <PortableText
                value={section.body}
                components={buildPortableTextComponents()}
              />
            ) : null}
          </div>
          <div className="space-y-4 rounded-[8px] hover-soft border border-stem-line bg-white/70 p-6">
            {(section.items ?? []).map((item: any) => (
              <div
                key={item.label ?? item._key}
                className="flex items-center justify-between border-b border-stem-line pb-3 last:border-b-0 last:pb-0"
              >
                <span className="text-sm text-stem-muted">{item.label}</span>
                <span className="text-xl font-semibold text-stem-text">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

function renderCardsSection(section: SectionData) {
  return (
    <Section>
      <Container>
        <div className="grid gap-6 md:grid-cols-2">
          {(section.items ?? []).map((item: any) => (
            <article
              key={item.title ?? item._key}
              className="overflow-hidden rounded-[8px] hover-soft border border-stem-line bg-white/70"
            >
              <ImageFrame
                image={item.image}
                alt={item.title}
                className="h-48"
                sizes="(min-width: 1024px) 520px, 90vw"
              />
              <div className="p-6">
                {item.tag ? (
                  <p className="text-xs uppercase tracking-[0.2em] text-stem-muted">
                    {item.tag}
                  </p>
                ) : null}
                <p className="mt-2 text-lg font-semibold text-stem-text">
                  {item.title}
                </p>
                {item.description ? (
                  <p className="mt-2 text-sm text-stem-muted">
                    {item.description}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function renderPeopleGridSection(section: SectionData) {
  return (
    <Section>
      <Container>
        {section.heading ? (
          <p className="text-sm uppercase tracking-[0.2em] text-stem-muted">
            {section.heading}
          </p>
        ) : null}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {(section.people ?? []).map((person: any) => (
            <div
              key={person.name ?? person._key}
              className="rounded-[8px] hover-soft border border-stem-line bg-white/70 p-4"
            >
              <ImageFrame
                image={person.image}
                alt={person.name}
                className="h-40 rounded-[8px] hover-soft"
                sizes="(min-width: 1024px) 280px, 90vw"
              />
              <div className="mt-4">
                <p className="text-sm font-semibold text-stem-text">
                  {person.name}
                </p>
                <p className="text-sm text-stem-muted">{person.role}</p>
                {(person.contactLines ?? []).map((line: string) => (
                  <p key={line} className="text-xs text-stem-muted">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function renderOpeningsSection(section: SectionData) {
  return (
    <Section>
      <Container>
        <div className="rounded-[8px] hover-soft border border-stem-line bg-white/70 p-8">
          {section.heading ? (
            <p className="text-sm uppercase tracking-[0.2em] text-stem-muted">
              {section.heading}
            </p>
          ) : null}
          <div className="mt-6 space-y-4">
            {(section.items ?? []).map((item: any) => (
              <div
                key={item.title ?? item._key}
                className="flex items-center justify-between border-b border-stem-line pb-4 text-stem-text last:border-b-0 last:pb-0"
              >
                <span className="text-lg font-medium">{item.title}</span>
                <span className="text-sm text-stem-muted">
                  {item.location}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

function renderContactSection(section: SectionData) {
  const card = section.contactCard ?? {};
  return (
    <Section className="pt-6">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            {section.kicker ? (
              <p className="text-sm uppercase tracking-[0.2em] text-stem-muted">
                {section.kicker}
              </p>
            ) : null}
            {section.heading ? (
              <h1 className="mt-4 text-3xl font-semibold text-stem-text md:text-4xl">
                {section.heading}
              </h1>
            ) : null}
            {section.body ? (
              <div className="mt-4 text-lg text-stem-muted">
                <PortableText
                  value={section.body}
                  components={buildPortableTextComponents()}
                />
              </div>
            ) : null}
          </div>
          <div className="rounded-[8px] hover-soft border border-stem-line bg-white/70 p-6">
            {card.title ? (
              <p className="text-sm uppercase tracking-[0.2em] text-stem-muted">
                {card.title}
              </p>
            ) : null}
            <div className="mt-4 space-y-3 text-stem-text">
              {card.email ? (
                <p className="text-base font-medium">{card.email}</p>
              ) : null}
              {card.phone ? <p className="text-base">{card.phone}</p> : null}
              {(card.addressLines ?? []).map((line: string) => (
                <p key={line} className="text-sm text-stem-muted">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function renderHoursSection(section: SectionData) {
  return (
    <Section>
      <Container>
        <div className="grid gap-10 md:grid-cols-[1fr_0.9fr] md:items-center">
          <div>
            {section.eyebrow ? (
              <p className="text-sm uppercase tracking-[0.2em] text-stem-muted">
                {section.eyebrow}
              </p>
            ) : null}
            {section.heading ? (
              <h2 className="mt-4 text-2xl font-semibold text-stem-text">
                {section.heading}
              </h2>
            ) : null}
          </div>
          <div className="rounded-[8px] hover-soft border border-stem-line bg-white/80 p-6">
            <div className="space-y-2 text-sm text-stem-text">
              {(section.items ?? []).map((item: any) => (
                <div
                  key={item.label ?? item._key}
                  className="flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function renderProfileSection(section: SectionData) {
  const person = section.person ?? {};
  return (
    <Section>
      <Container>
        <div className="grid gap-10 md:grid-cols-[1fr_0.8fr] md:items-center">
          <div>
            {section.eyebrow ? (
              <p className="text-sm uppercase tracking-[0.2em] text-stem-muted">
                {section.eyebrow}
              </p>
            ) : null}
            {section.heading ? (
              <h3 className="mt-4 text-2xl font-semibold text-stem-text">
                {section.heading}
              </h3>
            ) : null}
            {section.body ? (
              <div className="mt-4 text-base text-stem-muted">
                <PortableText
                  value={section.body}
                  components={buildPortableTextComponents()}
                />
              </div>
            ) : null}
          </div>
          <div className="rounded-[8px] hover-soft border border-stem-line bg-white/80 p-4">
            <ImageFrame
              image={person.image}
              alt={person.name}
              className="h-40 rounded-[8px] hover-soft"
              sizes="(min-width: 1024px) 320px, 80vw"
            />
            <div className="mt-4">
              <p className="text-sm font-semibold text-stem-text">
                {person.name}
              </p>
              <p className="text-sm text-stem-muted">{person.role}</p>
              {(person.contactLines ?? []).map((line: string) => (
                <p key={line} className="text-xs text-stem-muted">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function renderCaseCarouselSection(section: SectionData) {
  return (
    <Section>
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            {section.eyebrow ? (
              <p className="text-sm uppercase tracking-[0.2em] text-stem-muted">
                {section.eyebrow}
              </p>
            ) : null}
            {section.heading ? (
              <h2 className="mt-3 text-2xl font-semibold text-stem-text">
                {section.heading}
              </h2>
            ) : null}
          </div>
          {section.ctaLabel ? (
            <a
              href={section.ctaHref ?? "#"}
              className="text-sm font-medium text-stem-text"
            >
              {section.ctaLabel}
            </a>
          ) : null}
        </div>
      </Container>
      <div className="mt-8 overflow-x-auto">
        <div className="flex gap-6 px-6 pb-4">
          {(section.items ?? []).map((item: any) => {
            const content = (
              <>
                <ImageFrame
                  image={item.image}
                  alt={item.title}
                  className="h-48"
                  sizes="(min-width: 1024px) 320px, 80vw"
                />
                <div className="p-4">
                  {item.tag ? (
                    <p className="text-xs uppercase tracking-[0.2em] text-stem-muted">
                      {item.tag}
                    </p>
                  ) : null}
                  <p className="mt-2 text-base font-semibold text-stem-text">
                    {item.title}
                  </p>
                </div>
              </>
            );

            return (
              <article
                key={item.title ?? item._key}
                className="min-w-[240px] overflow-hidden rounded-[8px] hover-soft border border-stem-line bg-white/70 shadow-sm md:min-w-[300px]"
              >
                {item.href ? (
                  <a href={item.href} className="block">
                    {content}
                  </a>
                ) : (
                  content
                )}
              </article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function renderProcessGridSection(section: SectionData) {
  return (
    <Section>
      <Container>
        {section.heading ? (
          <p className="text-sm uppercase tracking-[0.2em] text-stem-muted">
            {section.heading}
          </p>
        ) : null}
        <div className="mt-6 grid gap-8 md:grid-cols-4">
          {(section.items ?? []).map((item: any) => (
            <div key={item.title ?? item._key}>
              <p className="text-sm font-semibold text-stem-text">
                {item.title}
              </p>
              {item.text ? (
                <p className="mt-2 text-sm text-stem-muted">{item.text}</p>
              ) : null}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function renderAwardsSection(section: SectionData) {
  return (
    <Section>
      <Container>
        {section.heading ? (
          <p className="text-center text-lg font-semibold text-stem-text">
            {section.heading}
          </p>
        ) : null}
        <div className="mt-6 divide-y divide-stem-line">
          {(section.items ?? []).map((item: any) => (
            <div
              key={item.category ?? item._key}
              className="flex flex-wrap items-center justify-between gap-4 py-4 text-sm text-stem-text"
            >
              <span className="uppercase tracking-[0.2em] text-stem-muted">
                {item.category}
              </span>
              <span>{item.award}</span>
              <span className="text-stem-muted">{item.year}</span>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function renderRichTextSection(section: SectionData) {
  return (
    <Section>
      <Container>
        <div className="max-w-3xl">
          {section.eyebrow ? (
            <p className="text-sm uppercase tracking-[0.2em] text-stem-muted">
              {section.eyebrow}
            </p>
          ) : null}
          {section.heading ? (
            <h2 className="mt-4 text-3xl font-semibold text-stem-text">
              {section.heading}
            </h2>
          ) : null}
          {section.body ? (
            <div className="mt-4 space-y-4 text-stem-text">
              <PortableText
                value={section.body}
                components={buildPortableTextComponents()}
              />
            </div>
          ) : null}
          {section.ctaLabel ? (
            <a
              href={section.ctaHref ?? "#"}
              className="mt-6 inline-flex rounded-full border border-stem-text/20 bg-white/70 px-4 py-2 text-sm font-medium text-stem-text"
            >
              {section.ctaLabel}
            </a>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}

export default function PageSections({ sections }: { sections: SectionData[] }) {
  return (
    <>
      {sections.map((section) => {
        switch (section._type) {
          case "heroSection":
            return (
              <div key={section._key}>{renderHeroSection(section)}</div>
            );
          case "splitSection":
            return (
              <div key={section._key}>{renderSplitSection(section)}</div>
            );
          case "listSection":
            return (
              <div key={section._key}>{renderListSection(section)}</div>
            );
          case "textGridSection":
            return (
              <div key={section._key}>{renderTextGridSection(section)}</div>
            );
          case "factsSection":
            return (
              <div key={section._key}>{renderFactsSection(section)}</div>
            );
          case "imageGridSection":
            return (
              <div key={section._key}>{renderImageGridSection(section)}</div>
            );
          case "statsSection":
            return (
              <div key={section._key}>{renderStatsSection(section)}</div>
            );
          case "cardsSection":
            return (
              <div key={section._key}>{renderCardsSection(section)}</div>
            );
          case "peopleGridSection":
            return (
              <div key={section._key}>{renderPeopleGridSection(section)}</div>
            );
          case "openingsSection":
            return (
              <div key={section._key}>{renderOpeningsSection(section)}</div>
            );
          case "contactSection":
            return (
              <div key={section._key}>{renderContactSection(section)}</div>
            );
          case "hoursSection":
            return <div key={section._key}>{renderHoursSection(section)}</div>;
          case "profileSection":
            return (
              <div key={section._key}>{renderProfileSection(section)}</div>
            );
          case "caseCarouselSection":
            return (
              <div key={section._key}>{renderCaseCarouselSection(section)}</div>
            );
          case "processGridSection":
            return (
              <div key={section._key}>{renderProcessGridSection(section)}</div>
            );
          case "awardsSection":
            return (
              <div key={section._key}>{renderAwardsSection(section)}</div>
            );
          case "richTextSection":
            return (
              <div key={section._key}>{renderRichTextSection(section)}</div>
            );
          default:
            return null;
        }
      })}
    </>
  );
}

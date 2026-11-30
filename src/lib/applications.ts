/**
 * Applications/industries content, sourced only from confirmed Stage 1 audit
 * material (blog posts + product page copy). Used on the homepage teaser
 * grid and the dedicated /applications page.
 */

export type Application = {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Real blog post slug to link to as evidence, where one exists. */
  relatedPostSlug?: string;
  /** The product page best suited to this use case. */
  relatedProductPath: "/mobile-cctv-trailers" | "/pole-cameras";
  relatedProductLabel: string;
};

export const applications: Application[] = [
  {
    slug: "construction",
    title: "Construction Sites",
    description:
      "Building sites are a well-known target when work stops for the day. Tools, materials and machinery are left overnight with no one watching, and theft, vandalism and out-of-hours trespass follow. Camera footage from the site has helped identify offenders, including on unmanned utility sites targeted for copper theft.",
    image: "/images/construction-site.jpg",
    imageAlt: "Construction site protected by a Mobile CCTV Solutions trailer",
    relatedPostSlug: "protecting-utility-sites-from-copper-theft",
    relatedProductPath: "/mobile-cctv-trailers",
    relatedProductLabel: "Mobile CCTV trailer hire for construction sites",
  },
  {
    slug: "events",
    title: "Events & Festivals",
    description:
      "Festivals and outdoor events of any size need coverage that goes up quickly and comes down again — from local council days to Sydney's largest annual gatherings, including five consecutive years securing the Lakemba Nights Ramadan Festival for a South West Sydney Council.",
    image: "/images/pole-camera-event-security.jpg",
    imageAlt: "Mobi Pole Cam providing event security coverage",
    relatedPostSlug: "securing-the-granny-smith-festival-with-mobile-cctv-solutions",
    relatedProductPath: "/mobile-cctv-trailers",
    relatedProductLabel: "Mobile CCTV trailer hire for events",
  },
  {
    slug: "councils",
    title: "Councils & Public Safety",
    description:
      "Councils need to monitor parks, skate parks and public spaces and deter antisocial behaviour, often in places with no power or network — already partnering with regional and metro councils across Australia.",
    image: "/images/office-security-via-entrance.jpg",
    imageAlt: "Mobile CCTV Solutions site security monitoring a public entrance",
    relatedPostSlug: "safeguarding-our-communities",
    relatedProductPath: "/pole-cameras",
    relatedProductLabel: "View pole cameras",
  },
  {
    slug: "mining",
    title: "Mining & Remote Sites",
    description:
      "Remote sites with no power or network infrastructure still need surveillance, and it has to run unattended for months at a time.",
    image: "/images/mine-cam-cctv.jpg",
    imageAlt: "Mobile CCTV trailer camera deployed on a mine site",
    relatedProductPath: "/pole-cameras",
    relatedProductLabel: "View pole cameras",
  },
  {
    slug: "utilities",
    title: "Utilities & Infrastructure",
    description:
      "Protecting unmanned substations and plant from copper theft, where live equipment poses a real danger to intruders as well as a costly, dangerous risk to the utility supplier.",
    image: "/images/cctv-solar-panels.jpg",
    imageAlt: "Solar panels powering a Mobile CCTV Solutions unit at an unmanned site",
    relatedPostSlug: "protecting-utility-sites-from-copper-theft",
    relatedProductPath: "/pole-cameras",
    relatedProductLabel: "View pole cameras",
  },
  {
    slug: "disaster-recovery",
    title: "Disaster Recovery",
    description:
      "Flood-affected areas are open to looting during recovery, and councils need cover in place fast. Equipment can be set up by a single person and be operating within minutes.",
    image: "/images/onsite-trailer-2018.jpg",
    imageAlt: "Mobile CCTV Solutions trailer deployed on site",
    relatedPostSlug: "immediate-security-and-live-monitoring-for-flood-affected-areas",
    relatedProductPath: "/mobile-cctv-trailers",
    relatedProductLabel: "Mobile CCTV trailer hire for disaster recovery",
  },
];

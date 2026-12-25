export type SocialKind =
  | "instagram"
  | "linkedin"
  | "twitter"
  | "soundcloud"
  | "youtube"
  | "tiktok"
  | "email";

export type Social = {
  kind: SocialKind;
  href: string;
  label?: string;
};

export type Resource = {
  label: string;
  href: string;
  note?: string;
  /** Optional logo tile shown to the left of the resource label (e.g. for product items). */
  logo?: Logo;
};

export type ResourceGroup = {
  title?: string;
  items: Resource[];
};

export type Logo = {
  src: string;
  /** Tile background color, used as the surface behind the logo image.
   *  Set to match the logo's native background to avoid visible letterbox. */
  bg: string;
  /** Optional padding inside the tile (% of tile size) for logos that need breathing room. */
  padding?: string;
  /** Optional border-radius override (e.g. "9999px" for circular logos). Defaults to tile radius. */
  radius?: string;
};

export type CTA = {
  label: string;
  href: string;
};

export type Profile = {
  slug: string;
  name: string;
  shortName?: string;
  tagline: string;
  description?: string;
  website?: { label: string; href: string };
  /** Primary call-to-action button rendered prominently in the hero. */
  cta?: CTA;
  socials: Social[];
  resources: ResourceGroup[];
  logo?: Logo;
  children?: Profile[];
  /** Label for the children section (e.g. "brands", "subsidiaries"). Defaults to "brands". */
  childrenLabel?: string;
  hiddenOnHQ?: boolean;
  cardHref?: string;
  childrenAfterResources?: boolean;
  services?: { name: string; description: string }[];
};

/** A press group gets its own page at /press/<slug>. */
export type PressGroup = {
  slug: string;
  title: string;
  tagline?: string;
  items: Resource[];
};

/** Press features, grouped by outlet or theme. Linked from the PRESS button on the HQ page. */
export const press: PressGroup[] = [
  {
    slug: "ucla",
    title: "UCLA",
    tagline: "Features with UCLA and the UCLA Alumni Association.",
    items: [
      {
        label: "What a UCLA Acceptance REALLY Means: 3 Layers of UCLA",
        href: "https://www.youtube.com/watch?v=zuTR5LFQvKE",
        note: "YouTube, UCLA Alumni",
      },
      {
        label: "UCLA Alumni Interview",
        href: "https://www.instagram.com/reel/DXz9gDqD2sn/?igsh=NTc4MTIwNjQ2YQ==",
        note: "Instagram Reel, UCLA Alumni",
      },
      {
        label: "Sam didn't just study at UCLA, he showed up for it",
        href: "https://www.linkedin.com/posts/ucla-alumni-association_sam-didnt-just-study-at-ucla-he-showed-ugcPost-7487899748646080514-0-C9",
        note: "LinkedIn, UCLA Alumni Association",
      },
      {
        label: "UCLA Alumni Feature",
        href: "https://www.instagram.com/reel/DbV6Thtj6YL/?igsh=NTc4MTIwNjQ2YQ==",
        note: "Instagram Reel, UCLA Alumni",
      },
    ],
  },
  {
    slug: "interviews",
    title: "Podcasts & Interviews",
    tagline: "Long-form conversations on building FLAIR, MTRNM, and Stealth Labs.",
    items: [
      {
        label: "From Club Promoter at 19 to Multi-Founder at 23 (Over $1M ARR)",
        href: "https://youtu.be/OkBLSlABZg0",
        note: "YouTube, Cole Hume",
      },
    ],
  },
];

export const personal = {
  name: "Sam Freeman",
  intro: "Building across marketing, global events, and AI.",
  socials: [
    { kind: "instagram" as const, href: "https://www.instagram.com/sam_.f" },
    { kind: "linkedin" as const, href: "https://www.linkedin.com/in/samjfreeman1/" },
    { kind: "email" as const, href: "mailto:sam@theflaircollective.com" },
  ],
};

// Shared resource: appears under both FLAIR Marketing and MTRNM
const methodOasisRecap: Resource = {
  label: "method oasis Recap Deck",
  href: "https://www.canva.com/design/DAHHkeoN3xo/hXP9G-uB661W-JuurynxoQ/view",
  note: "Coachella with method & Ulta Beauty",
};

const wowMediaCaseStudy: Resource = {
  label: "FLAIR x WOW Media",
  href: "https://www.canva.com/design/DAGpLWLLx_k/2hFP3hOzYjE_v9rxJUey7Q/view?utm_content=DAGpLWLLx_k&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=he9b4670336",
};

export const profiles: Profile[] = [
  {
    slug: "flair",
    name: "FLAIR",
    shortName: "FLAIR",
    tagline: "College and next-gen marketing, influencer marketing, live experiences, and concierge.",
    description:
      "College and next-gen marketing, creator campaigns, and live experiences.",
    website: { label: "theflaircollective.com", href: "https://theflaircollective.com" },
    socials: [
      { kind: "instagram", href: "https://www.instagram.com/flairdidthat" },
      { kind: "linkedin", href: "https://www.linkedin.com/company/the-flair-collective" },
    ],
    logo: { src: "/logos/flair.png", bg: "#ffffff" },
    resources: [],
    childrenLabel: "initiatives",
    children: [
      {
        slug: "college",
        name: "FLAIR College & Next-Gen",
        tagline: "Campus marketing, college case studies, and college tech.",
        description: "Campus marketing for brands, from ambassador programs and sampling to college tours and live activations.",
        socials: [],
        resources: [
          {
            items: [
              {
                label: "FLAIR - FULL COLLEGE CAPABILITIES DECK",
                href: "https://canva.link/hd2rvqyjvi6wuo6",
              },
              {
                label: "FLAIR - ALWAYS ON CAMPUS DECK",
                href: "https://canva.link/mdeo15oc79z6l3a",
              },
            ],
          },
          {
            title: "FLAIR College & Next-Gen Case Studies",
            items: [
              {
                label: "FLAIR x Coca-Cola",
                href: "https://www.canva.com/design/DAGWNl9_akg/tj5HQynojoERC47V2aPjTw/view?utm_content=DAGWNl9_akg&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h86867bdb5e",
              },
              {
                label: "FLAIR x Monster Energy",
                href: "https://www.canva.com/design/DAGHHHFbKiA/YsFw0cAfWrQ2Sp1QqWrsVw/view?utm_content=DAGHHHFbKiA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h7689cd47e4#1",
              },
              {
                label: "FLAIR x Real American Beer",
                href: "https://drive.google.com/file/d/1dEwxQ9kcBg3RkqbF_psn9kq3nPy9bbvY/view",
              },
              wowMediaCaseStudy,
            ],
          },
        ],
        childrenLabel: "College Tech",
        childrenAfterResources: true,
        children: [
          {
            slug: "campuslink",
            name: "CampusLink",
            tagline: "FLAIR's college marketing platform",
            description:
              "CampusLink connects brands with student organizations, events, and creators.",
            website: { label: "joincampuslink.com", href: "https://joincampuslink.com" },
            socials: [
              { kind: "instagram", href: "https://www.instagram.com/joincampuslink" },
              { kind: "linkedin", href: "https://www.linkedin.com/company/joincampuslink" },
            ],
            logo: { src: "/logos/campuslink.png", bg: "#ffffff", padding: "12%" },
            resources: [],
          },
          {
            slug: "rollcall",
            name: "Rollcall",
            tagline: "Campaign operations, creative review, and payouts for college campaigns.",
            website: { label: "withrollcall.com", href: "https://withrollcall.com" },
            cardHref: "https://withrollcall.com",
            logo: { src: "/logos/rollcall.png", bg: "#ffffff" },
            socials: [],
            resources: [],
          },
        ],
      },
      {
        slug: "marketing",
        name: "FLAIR Marketing",
        tagline: "Full-service social, digital, experiential, paid media, and more.",
        description: "Creator campaigns, live experiences, and sponsorships.",
        socials: [],
        resources: [
          {
            items: [
              {
                label: "FLAIR Marketing Deck",
                href: "https://www.canva.com/design/DAHG5rlUg_8/J1P3uaq_MG8Up1vIvIFxPQ/view?utm_content=DAHG5rlUg_8&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h2c8f57f4a1",
              },
              {
                label: "FLAIR x Equinox Run: Sponsorship Deck",
                href: "https://www.canva.com/design/DAHKosoPxWQ/qU3hQx-J_V_wl0wuAlcmiw/view?utm_content=DAHKosoPxWQ&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hef6b7239f7#1",
              },
              {
                label: "Super Bowl LXI Brand Activations Deck",
                note: "Private lots next to SoFi Stadium.",
                href: "https://www.canva.com/design/DAHUpY03_ag/6_xaNnAxSIMUbfivqHP5PQ/view",
              },
            ],
          },
          {
            title: "Case Studies",
            items: [
              methodOasisRecap,
              wowMediaCaseStudy,
              {
                label: "FLAIR x Oakley Meta: Equinox Run Commercial",
                href: "https://www.instagram.com/flairdidthat/reel/DhD3x-KJj_G/",
                note: "Equinox Run Vol. 7",
              },
            ],
          },
        ],
      },
      {
        slug: "concierge",
        name: "FLAIR Concierge",
        tagline: "Anything you need.",
        description: "Private properties, events, and hospitality.",
        services: [
          { name: "Luxury Transportation", description: "Black SUVs, sprinters, limos, and party buses" },
          { name: "Nightlife & Hospitality", description: "VIP table service and exclusive venue access" },
          { name: "Yacht Charters", description: "Luxury yacht charters and exclusive boat experiences" },
          { name: "Event Production", description: "Full-service event production including lighting, sound, and security" },
          { name: "Venue Rentals", description: "Luxury mansions and premium event spaces" },
          { name: "Restaurant Experiences", description: "Premium reservations and private dining arrangements" },
          { name: "Exotic Car Rentals", description: "Luxury and exotic vehicle rentals" },
          { name: "Private Jet Charter", description: "Private jet charter and service" },
          { name: "Helicopter Charter", description: "Private helicopter charter and service" },
          { name: "Event Catering", description: "Premium catering services for all occasions" },
          { name: "Private Chefs", description: "Personal chef services and culinary experiences" },
          { name: "Luxury Watches", description: "Premium timepieces and watch concierge services" },
        ],
        website: { label: "theflairconcierge.com", href: "https://theflairconcierge.com" },
        socials: [
          { kind: "instagram", href: "https://www.instagram.com/flairconcierge" },
        ],
        resources: [
          {
            title: "Portfolio",
            items: [
              {
                label: "Houses & Mansions",
                href: "/houses",
                note: "Explore private homes and estates in Los Angeles, Coachella, and the Hamptons.",
              },
            ],
          },
        ],
      },
      {
        slug: "other-projects",
        name: "Other Projects",
        tagline: "Smaller and paused projects.",
        socials: [],
        resources: [],
        childrenLabel: "projects",
        children: [
          {
            slug: "parking-meter-agent",
            name: "Parking Meter Agent",
            tagline: "Keeps your parking meter paid until you leave.",
            website: { label: "parkingmeteragent.com", href: "https://parkingmeteragent.com" },
            socials: [],
            logo: { src: "/logos/parking-meter-agent.png", bg: "#e6e6e6", radius: "9999px" },
            resources: [],
          },
          {
            slug: "price-errors",
            name: "Price Errors",
            tagline: "The price errors, deals, and freebies app.",
            website: {
              label: "Download on the App Store",
              href: "https://apps.apple.com/us/app/priceerrors-deals/id6763816521",
            },
            socials: [
              { kind: "instagram", href: "https://www.instagram.com/priceerrorsapp" },
            ],
            logo: { src: "/logos/price-errors.png", bg: "#00c897" },
            resources: [],
          },
        ],
      },
    ],
  },
  {
    slug: "mtrnm",
    name: "MTRNM",
    tagline: "Global house music events.",
    description:
      "MTRNM (Metronome) is a global house music platform operating across 12 countries & 18 cities that combines curated live experiences with a media engine and brand ecosystem, operating as an events label, cultural curator, and lifestyle brand.",
    website: { label: "mtrnm.co", href: "https://www.mtrnm.co" },
    socials: [
      { kind: "instagram", href: "https://www.instagram.com/mtrnm_" },
      { kind: "youtube", href: "https://www.youtube.com/@MTRNMofficial" },
      { kind: "linkedin", href: "https://www.linkedin.com/company/mtrnm" },
    ],
    logo: { src: "/logos/mtrnm-green.jpg", bg: "#003312" },
    resources: [
      {
        title: "Press",
        items: [
          {
            label: "From LA to Dubai: How MTRNM Is Building a Global House Music Community",
            href: "https://mixmaguae.com/read/mtrnm-interview-news",
            note: "Mixmag UAE · November 23, 2026",
          },
        ],
      },
      {
        items: [
          {
            label: "MTRNM Press Kit",
            href: "https://www.canva.com/design/DAGl1YiBte8/uiLl_aUFG6DEB4IVfC4szA/view",
          },
          {
            label: "MTRNM Partnerships Deck",
            href: "https://www.canva.com/design/DAGt_oIo3BY/StFczSkMjwUX9Rdv8Gj3QA/view#1",
          },
          {
            label: "“Night At The Museum” Concept Deck",
            href: "https://canva.link/zkzck3br8ca96a8",
          },
          methodOasisRecap,
        ],
      },
      {
        title: "Our Best Events",
        items: [
          {
            label: "Mountains of Malibu",
            href: "https://www.instagram.com/reels/DKicdbcS1KQ/",
          },
          {
            label: "Natural History Museum of Los Angeles",
            href: "https://www.instagram.com/reels/DJLECY6vyL8/",
            note: "MTRNM's “Night At The Museum” debut",
          },
          {
            label: "Natural History Museum of London",
            href: "https://www.instagram.com/p/DYP0KPvkUfX/?igsh=NTc4MTIwNjQ2YQ%3D%3D",
          },
          {
            label: "Surrogates Courthouse, Manhattan, NYC",
            href: "https://www.instagram.com/p/DWm5T51mFml/?igsh=NTc4MTIwNjQ2YQ%3D%3D",
          },
          {
            label: "method oasis afterparty @ Coachella",
            href: "https://www.instagram.com/p/DXKIPYtlbIB/?igsh=NTc4MTIwNjQ2YQ==",
            note: "with method & Ulta Beauty",
          },
          {
            label: "The Dead Sea, Amman, Jordan",
            href: "https://www.instagram.com/p/DNlM_CFoe_y/?igsh=NTc4MTIwNjQ2YQ==",
          },
          {
            label: "3,000 people in Çeşme, Turkey with &ME (Keinemusik)",
            href: "https://www.instagram.com/p/Db_LrsZDLZF/?hl=en&img_index=1",
          },
        ],
      },
    ],
  },
  {
    slug: "stealth-labs",
    name: "Stealth Labs",
    tagline: "AI Infrastructure.",
    description: "AI Infrastructure for underserved industries.",
    website: { label: "stealth-labs.ai", href: "https://stealth-labs.ai" },
    socials: [],
    logo: { src: "/logos/stealth-labs.png", bg: "#000000" },
    resources: [
      {
        title: "Our Products",
        items: [
          {
            label: "Vetra AI",
            href: "https://www.joinvetra.ai/",
            note: "Brand safety vetting AI for influencers. Vetting, monitoring, content review, and creator discovery.",
            logo: {
              src: "/logos/vetra.png",
              bg: "#025100",
              radius: "9999px",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "techspace",
    name: "TechSpace",
    tagline: "Curated events for startups, VCs, and family offices.",
    description:
      "TechSpace curates high-impact events and experiences for startups, banks, VCs, and family offices through dinners, events, and conferences.",
    website: { label: "techspace.vc", href: "https://techspace.vc" },
    socials: [
      { kind: "instagram", href: "https://www.instagram.com/techspace.vc/" },
      { kind: "linkedin", href: "https://www.linkedin.com/company/tech-space-vc" },
    ],
    logo: { src: "/logos/techspace.png", bg: "#000000" },
    resources: [],
  },
  {
    slug: "crosspoint",
    name: "CrossPoint",
    tagline: "Connecting Influence Across the Americas.",
    description:
      "We help U.S. enterprises and high-growth companies expand into Latin America. Strategy for the region, and the relationships across government, banking, legal and industry that turn it into results on the ground.",
    website: { label: "crosspointulg.com", href: "https://crosspointulg.com" },
    socials: [],
    logo: { src: "/logos/crosspoint.svg", bg: "#2b3a6b", padding: "14%" },
    resources: [],
  },
  {
    slug: "pallet-wholesale",
    name: "Pallet Wholesale",
    tagline: "Wholesale and liquidation marketplace.",
    description:
      "We help businesses buy and sell wholesale and liquidation inventory across categories, from consumer packaged goods and beauty products to fashion, footwear, and other retail merchandise.",
    website: { label: "palletwholesale.io", href: "https://palletwholesale.io" },
    socials: [],
    logo: { src: "/logos/pallet-wholesale-blue.png", bg: "#246bfe" },
    resources: [],
  },
];

export function findPressGroup(slug: string): PressGroup | null {
  return press.find((g) => g.slug === slug) ?? null;
}

export function findProfile(slugs: string[]): Profile | null {
  let current: Profile | undefined;
  let pool = profiles;
  for (const slug of slugs) {
    current = pool.find((p) => p.slug === slug);
    if (!current) return null;
    pool = current.children ?? [];
  }
  return current ?? null;
}

export function getAncestors(slugs: string[]): Profile[] {
  const ancestors: Profile[] = [];
  let pool = profiles;
  for (let i = 0; i < slugs.length - 1; i++) {
    const found = pool.find((p) => p.slug === slugs[i]);
    if (!found) break;
    ancestors.push(found);
    pool = found.children ?? [];
  }
  return ancestors;
}

export function allProfilePaths(): string[][] {
  const out: string[][] = [];
  const walk = (nodes: Profile[], trail: string[]) => {
    for (const n of nodes) {
      const next = [...trail, n.slug];
      out.push(next);
      if (n.children?.length) walk(n.children, next);
    }
  };
  walk(profiles, []);
  return out;
}

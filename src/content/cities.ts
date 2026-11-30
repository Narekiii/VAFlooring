/**
 * City landing pages (/service-areas/<slug>).
 *
 * Each page must stay useful on its own: local facts that are true (neighborhoods, ZIP codes,
 * distance from the showroom, the kind of housing), how we work there, and links to the
 * services. Never invent jobs, customers or reviews here. Real projects appear on a city page
 * automatically when a published project in content/projects.ts has a matching `location`.
 *
 * Distances are straight-line miles from the Sun Valley showroom to the city center, rounded.
 */

export type City = {
  slug: string;
  name: string;
  county: "Los Angeles County" | "Orange County" | "Ventura County";
  /** "a city" or "a neighborhood of the City of Los Angeles". */
  kind: "city" | "la-neighborhood";
  miles: number;
  zips: string[];
  neighborhoods: string[];
  metaDescription: string;
  /** Opening paragraph (unique per city). */
  intro: string;
  /** "Homes and buildings in <city>" section: what we see and plan for there. */
  housing: string[];
  /** Short, city-specific FAQ answer about older buildings / property types. */
  propertyNote: string;
  /** Nearby city slugs to link to. */
  nearby: string[];
};

export const cities: City[] = [
  {
    slug: "sun-valley",
    name: "Sun Valley",
    county: "Los Angeles County",
    kind: "la-neighborhood",
    miles: 2,
    zips: ["91352"],
    neighborhoods: ["Sun Valley", "Shadow Hills", "La Tuna Canyon"],
    metaDescription:
      "Flooring store and installer in Sun Valley, CA. Visit our Pendleton St showroom for hardwood, LVP, laminate, carpet and tile, installed by our own crews.",
    intro:
      "Sun Valley is home. Our showroom, design center and warehouse are on Pendleton Street, so for Sun Valley homes, ADUs and apartment buildings we are minutes away, and you can see samples in person before you choose.",
    housing: [
      "Sun Valley has a mix of single-family homes on larger lots, newer ADUs and apartment buildings, along with light-industrial and commercial space. Many lots have room for an ADU, and we supply and install flooring for those builds alongside the rest of the house.",
      "A lot of the housing here was built before 1978. We are an EPA Lead-Safe Certified Firm, and we follow lead-safe work practices when a job disturbs painted surfaces in older homes, such as removing old baseboards.",
    ],
    propertyNote:
      "Yes. Sun Valley homes range from older single-family houses to new ADUs, and we work on both. For homes built before 1978 we follow EPA lead-safe work practices.",
    nearby: ["burbank", "north-hollywood", "van-nuys", "glendale"],
  },
  {
    slug: "burbank",
    name: "Burbank",
    county: "Los Angeles County",
    kind: "city",
    miles: 6,
    zips: ["91501", "91502", "91504", "91505", "91506"],
    neighborhoods: ["Magnolia Park", "the Rancho", "Burbank Hills", "the Media District", "Downtown Burbank"],
    metaDescription:
      "Flooring installation in Burbank, CA: hardwood, LVP, laminate, carpet and tile for homes, ADUs and apartments, from our showroom next door in Sun Valley.",
    intro:
      "Burbank borders Sun Valley, and our showroom is about 6 miles from the center of Burbank. We supply and install flooring for Burbank homes, ADUs, apartment buildings and commercial spaces, with materials and installation from one company.",
    housing: [
      "Much of Burbank is post-war single-family homes, many in neighborhoods like Magnolia Park and the hillside streets above Glenoaks Boulevard, plus a large number of apartment and condominium buildings. Owners often replace carpet with hardwood, engineered wood or luxury vinyl plank, and condo projects usually need to meet building or HOA sound requirements.",
      "When an HOA or building requires a sound rating, we choose underlayment and products to match, and we check those documents before ordering. For homes built before 1978, we follow EPA lead-safe work practices.",
    ],
    propertyNote:
      "Yes. We work in Burbank single-family homes, condos and apartment buildings. For condos we check the HOA’s flooring and sound requirements before ordering material.",
    nearby: ["sun-valley", "glendale", "north-hollywood", "studio-city"],
  },
  {
    slug: "glendale",
    name: "Glendale",
    county: "Los Angeles County",
    kind: "city",
    miles: 10,
    zips: ["91201", "91202", "91203", "91204", "91205", "91206", "91207", "91208"],
    neighborhoods: ["Montrose", "Rossmoyne", "Adams Hill", "Kenneth Village", "Downtown Glendale"],
    metaDescription:
      "Flooring installation in Glendale, CA for homes, condos and apartment buildings: hardwood, LVP, laminate, carpet and tile, supplied and installed by one company.",
    intro:
      "Our Sun Valley showroom is about 10 miles from downtown Glendale. We supply and install hardwood, luxury vinyl plank, laminate, carpet and tile for Glendale homes, condos, apartment buildings and commercial interiors.",
    housing: [
      "Glendale combines older single-family neighborhoods such as Rossmoyne and Adams Hill with a dense core of apartment and condominium buildings around Brand Boulevard. Older homes often have original hardwood under carpet, and we can talk through whether to keep it or install new flooring.",
      "Many Glendale apartment buildings change hands between tenants regularly, so we also work with owners and property managers on unit turnovers, keeping the same flooring across units when they want it.",
    ],
    propertyNote:
      "Yes. We work in Glendale houses, condos and apartment buildings, including occupied buildings. For homes and buildings built before 1978 we follow EPA lead-safe work practices.",
    nearby: ["burbank", "pasadena", "sun-valley", "studio-city"],
  },
  {
    slug: "pasadena",
    name: "Pasadena",
    county: "Los Angeles County",
    kind: "city",
    miles: 15,
    zips: ["91101", "91103", "91104", "91105", "91106", "91107"],
    neighborhoods: ["Bungalow Heaven", "Madison Heights", "Linda Vista", "Old Pasadena", "East Pasadena"],
    metaDescription:
      "Flooring installation in Pasadena, CA: hardwood, engineered wood, LVP, carpet and tile for older homes, condos and apartments. Licensed and EPA Lead-Safe Certified.",
    intro:
      "We serve Pasadena from our showroom in Sun Valley, about 15 miles away. We supply and install flooring for Pasadena homes, condos, apartment buildings and commercial spaces.",
    housing: [
      "Pasadena is known for its older housing, including Craftsman bungalows in neighborhoods like Bungalow Heaven and larger period homes in Madison Heights and Linda Vista. In older homes we look closely at the subfloor, floor height at doorways and how a new floor meets existing trim before we recommend a product.",
      "Most of these homes were built before 1978. As an EPA Lead-Safe Certified Firm, we follow lead-safe work practices whenever a job disturbs painted surfaces such as baseboards and door casings.",
    ],
    propertyNote:
      "Yes. A large share of Pasadena homes are older, and we plan for that: subfloor condition, floor heights at doorways, and EPA lead-safe work practices for homes built before 1978.",
    nearby: ["glendale", "burbank", "studio-city"],
  },
  {
    slug: "north-hollywood",
    name: "North Hollywood",
    county: "Los Angeles County",
    kind: "la-neighborhood",
    miles: 4,
    zips: ["91601", "91602", "91605", "91606"],
    neighborhoods: ["NoHo Arts District", "Valley Village", "Toluca Lake", "Valley Glen"],
    metaDescription:
      "Flooring installation in North Hollywood (NoHo): LVP, laminate, carpet, hardwood and tile for apartments, condos and homes, from our Sun Valley showroom 4 miles away.",
    intro:
      "North Hollywood is about 4 miles from our Sun Valley showroom. We supply and install flooring for NoHo apartments, condos and single-family homes, and for the apartment owners and property managers who keep units ready to rent.",
    housing: [
      "North Hollywood has a large number of apartment buildings, from older garden-style buildings to newer mid-rise projects near the Arts District, alongside single-family streets toward Valley Village and Toluca Lake.",
      "For rental units, luxury vinyl plank and carpet are common choices, and we can keep a standard product for an owner’s units so each turnover matches the last. For homes built before 1978 we follow EPA lead-safe work practices.",
    ],
    propertyNote:
      "Yes. A lot of our North Hollywood work is apartments and condos as well as homes. We can schedule installation between move-out and move-in for rental units.",
    nearby: ["sun-valley", "studio-city", "van-nuys", "burbank"],
  },
  {
    slug: "van-nuys",
    name: "Van Nuys",
    county: "Los Angeles County",
    kind: "la-neighborhood",
    miles: 6,
    zips: ["91401", "91405", "91406", "91411"],
    neighborhoods: ["Lake Balboa", "Valley Glen", "the Van Nuys Airport area"],
    metaDescription:
      "Flooring installation in Van Nuys, CA: LVP, laminate, carpet, hardwood and tile for homes, apartments and commercial spaces, from our Sun Valley showroom.",
    intro:
      "Van Nuys is about 6 miles from our Sun Valley showroom. We supply and install flooring for Van Nuys homes, apartment buildings, offices and commercial spaces.",
    housing: [
      "Van Nuys sits in the middle of the San Fernando Valley, with single-family neighborhoods, many apartment buildings along its main corridors, and commercial and light-industrial space near the airport.",
      "Apartment owners here often want a durable, consistent floor across units, and homeowners often replace older carpet with luxury vinyl plank, laminate or engineered hardwood. For homes built before 1978 we follow EPA lead-safe work practices.",
    ],
    propertyNote:
      "Yes. We install flooring in Van Nuys homes, apartment buildings and commercial spaces, and we coordinate apartment work with the owner or property manager.",
    nearby: ["sherman-oaks", "north-hollywood", "northridge", "sun-valley"],
  },
  {
    slug: "sherman-oaks",
    name: "Sherman Oaks",
    county: "Los Angeles County",
    kind: "la-neighborhood",
    miles: 8,
    zips: ["91403", "91423"],
    neighborhoods: ["South of the Boulevard", "the flats north of Ventura Boulevard", "the Ventura Boulevard corridor"],
    metaDescription:
      "Flooring installation in Sherman Oaks, CA: hardwood, engineered wood, LVP, carpet and tile for homes, hillside houses and condos, from our Sun Valley showroom.",
    intro:
      "Sherman Oaks is about 8 miles from our Sun Valley showroom. We supply and install flooring for Sherman Oaks homes, hillside houses, condos and apartments.",
    housing: [
      "Sherman Oaks has single-family homes on the flats north of Ventura Boulevard, hillside homes south of it, and many condominium and apartment buildings near the Boulevard.",
      "For hillside homes we plan delivery and access ahead of time. For condos we check the HOA’s flooring and sound requirements before ordering. For homes built before 1978 we follow EPA lead-safe work practices.",
    ],
    propertyNote:
      "Yes. We work in Sherman Oaks homes, hillside houses, condos and apartment buildings. Condo projects start with the HOA’s flooring rules.",
    nearby: ["studio-city", "van-nuys", "north-hollywood"],
  },
  {
    slug: "studio-city",
    name: "Studio City",
    county: "Los Angeles County",
    kind: "la-neighborhood",
    miles: 7,
    zips: ["91604"],
    neighborhoods: ["Colfax Meadows", "Silver Triangle", "the Ventura Boulevard corridor"],
    metaDescription:
      "Flooring installation in Studio City, CA: hardwood, engineered wood, LVP, carpet and tile for homes and condos, supplied and installed from our Sun Valley showroom.",
    intro:
      "Studio City is about 7 miles from our Sun Valley showroom. We supply and install flooring for Studio City homes, hillside houses, condos and apartments.",
    housing: [
      "Studio City has mid-century single-family homes on the flats, hillside homes in the canyons to the south, and condominium and apartment buildings along Ventura Boulevard and the streets near it.",
      "Hardwood and engineered wood are common choices in homes here, and we help compare them with luxury vinyl plank where moisture or budget matters. For homes built before 1978 we follow EPA lead-safe work practices.",
    ],
    propertyNote:
      "Yes. We install flooring in Studio City homes, hillside houses and condos. For condos we check the HOA’s sound and flooring requirements first.",
    nearby: ["sherman-oaks", "north-hollywood", "burbank"],
  },
  {
    slug: "northridge",
    name: "Northridge",
    county: "Los Angeles County",
    kind: "la-neighborhood",
    miles: 10,
    zips: ["91324", "91325", "91330"],
    neighborhoods: ["the area around CSUN", "Northridge East", "Northridge West"],
    metaDescription:
      "Flooring installation in Northridge, CA: LVP, laminate, carpet, hardwood and tile for homes and rental properties near CSUN, from our Sun Valley showroom.",
    intro:
      "Northridge is about 10 miles from our Sun Valley showroom. We supply and install flooring for Northridge homes, apartment buildings and rental properties.",
    housing: [
      "Northridge is mostly single-family homes, with apartment buildings and rental homes concentrated around California State University, Northridge (CSUN).",
      "Rental owners near campus often want flooring that stands up to frequent turnover, such as luxury vinyl plank or carpet, installed in the window between tenants. For homes built before 1978 we follow EPA lead-safe work practices.",
    ],
    propertyNote:
      "Yes. We work on Northridge homes as well as rental houses and apartments near CSUN, and we can schedule rental work between tenants.",
    nearby: ["van-nuys", "santa-clarita", "sun-valley"],
  },
  {
    slug: "santa-clarita",
    name: "Santa Clarita",
    county: "Los Angeles County",
    kind: "city",
    miles: 14,
    zips: ["91321", "91350", "91351", "91354", "91355", "91387"],
    neighborhoods: ["Valencia", "Saugus", "Newhall", "Canyon Country"],
    metaDescription:
      "Flooring installation in Santa Clarita, CA, including Valencia, Saugus, Newhall and Canyon Country: hardwood, LVP, laminate, carpet and tile for homes and HOAs.",
    intro:
      "Santa Clarita is about 14 miles from our Sun Valley showroom, a short drive up the 5 or the 14. We supply and install flooring across Valencia, Saugus, Newhall and Canyon Country.",
    housing: [
      "Much of Santa Clarita is planned communities and tract homes, many with HOAs, along with older homes in Newhall and apartment and condominium communities across the valley.",
      "Homeowners here often replace builder-grade carpet with luxury vinyl plank, laminate or engineered hardwood. In HOA communities we check any flooring rules before ordering material.",
    ],
    propertyNote:
      "Yes. We install flooring in Santa Clarita homes, condos, townhomes and apartment communities. In HOA communities we check the association’s flooring rules first.",
    nearby: ["northridge", "sun-valley"],
  },
];

export const cityHref = (c: Pick<City, "slug">) => `/service-areas/${c.slug}`;
export const getCity = (slug: string) => cities.find((c) => c.slug === slug);
/** Look up a city page by display name (used to link names in the service-area lists). */
export const cityByName = (name: string) => cities.find((c) => c.name === name);

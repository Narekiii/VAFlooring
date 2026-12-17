import type { Faq } from "./services";

/**
 * Answers to questions customers ask before choosing or installing flooring (/flooring-questions).
 * Plain, direct answers that answer engines can quote. Keep them general and accurate:
 * no performance or warranty promises; point to the manufacturer's instructions where they decide.
 * Questions already answered on a product or installation page are not repeated here.
 */

export type FaqGroup = { id: string; title: string; intro: string; faqs: Faq[] };

export const flooringQuestions: FaqGroup[] = [
  {
    id: "choosing",
    title: "Choosing a floor",
    intro: "How the main floor types compare, in plain terms.",
    faqs: [
      {
        q: "Which flooring is best for a home with kids or pets?",
        a: "There is no single right answer, but luxury vinyl plank (LVP) and porcelain tile are common choices for busy homes because they handle spills and everyday wear well. Laminate is also durable on its surface. Hardwood can be refinished over time but shows scratches and dents more easily. Bring your situation to the showroom and we’ll compare real samples side by side.",
      },
      {
        q: "What flooring is best for a rental unit?",
        a: "Many owners choose luxury vinyl plank or carpet for rentals because they are cost-effective to install and replace between tenants, and keeping one standard product makes every unit match. The right choice depends on the building, the rent level and any HOA or sound rules.",
      },
      {
        q: "Is engineered hardwood real wood?",
        a: "Yes. Engineered hardwood has a top layer of real wood over a core of plywood or other wood layers. It looks like solid hardwood once installed, and many engineered products can go over concrete slabs, where solid hardwood usually can’t.",
      },
      {
        q: "What does SPC or WPC mean on vinyl flooring?",
        a: "They describe the core of a rigid vinyl plank. SPC (stone plastic composite) has a dense, stone-based core that feels firm underfoot. WPC (wood plastic composite) has a foamed core that feels a little softer and warmer. Both are installed as floating click floors.",
      },
      {
        q: "What is an attached pad on vinyl or laminate plank?",
        a: "It is an underlayment bonded to the back of the plank at the factory. It saves a step during installation and adds some cushion and sound reduction. If a plank has an attached pad, most manufacturers say not to add a second underlayment.",
      },
    ],
  },
  {
    id: "installing",
    title: "Installation questions",
    intro: "What happens before and during installation.",
    faqs: [
      {
        q: "Can luxury vinyl plank go over existing tile?",
        a: "Often, yes. The tile must be firmly bonded and flat, and deep grout lines usually need to be filled or leveled so they don’t show through. The extra height also has to work at doors, cabinets and appliances. We check all of this, and the manufacturer’s instructions, before recommending it.",
      },
      {
        q: "Do you need to remove my old flooring first?",
        a: "It depends on what is there now and what is going in. Carpet and pad are always removed. Some floating floors can go over existing hard flooring if it is flat and sound; other jobs need the old floor taken up. We tell you which applies, and whether removal is included, in the estimate.",
      },
      {
        q: "Does new flooring need to acclimate before installation?",
        a: "Some products do and some don’t. Many hardwood and laminate products ask for a set acclimation period in the room before installation; many rigid vinyl products don’t require one. We follow the instructions for the specific product you choose.",
      },
      {
        q: "Why does subfloor flatness matter?",
        a: "Floating floors such as LVP and laminate need a flat subfloor or the joints can separate, click or flex. Manufacturers publish a flatness tolerance, and we check the subfloor against it and level low spots before installation where needed.",
      },
      {
        q: "Can you install flooring on stairs?",
        a: "Yes. We install carpet on stairs, and stair treads and nosings for hardwood, laminate and vinyl when the product line offers matching pieces.",
      },
      {
        q: "How long does a typical flooring installation take?",
        a: "It depends on the area, the material, the condition of the subfloor and any prep work. A single room is often a short job; a whole home or a building takes longer. We confirm the schedule with you in the estimate, before work starts.",
      },
    ],
  },
  {
    id: "estimates",
    title: "Estimates, licensing and older homes",
    intro: "What to expect when you ask for a price, and why our licenses matter.",
    faqs: [
      {
        // Keep in step with SHAW_PRICES in src/lib/shaw-pricing.ts.
        q: "How much does Shaw flooring cost installed in Los Angeles?",
        a: "As an authorized Shaw Floors retailer, V & A Flooring Inc lists starting prices per square foot, material + labor: Shaw carpet from $2.75, carpet tile from $3.50, luxury vinyl plank (LVP) from $3.65, engineered hardwood from $9.00 and tile from $9.50. Your price depends on the collection, the area and the subfloor. Call (818) 843-4773 or request an estimate for an exact price.",
      },
      {
        q: "What does a flooring estimate include?",
        a: "Our estimates list the areas, the material, the subfloor preparation, the installation, and items such as baseboards, transitions and stairs when they are part of the job. We also say what is not included, so there are no surprises later.",
      },
      {
        q: "What does an EPA Lead-Safe Certified Firm mean for my home?",
        a: "Homes and apartment buildings built before 1978 may have lead-based paint. When renovation work disturbs painted surfaces, such as removing baseboards, federal rules require a lead-safe certified firm and lead-safe work practices. V & A Flooring Inc is an EPA Lead-Safe Certified Firm.",
      },
      {
        q: "Why does a California contractor license matter for flooring?",
        a: "In California, flooring jobs above a small dollar threshold must be done by a licensed contractor. You can look up any contractor’s license on the CSLB website to check that it is active and see its classifications. Ours includes C-15 (flooring and floor covering) and C-54 (tile).",
      },
      {
        q: "What is a DIR public works registration?",
        a: "California requires contractors who work on public works projects, such as many publicly funded buildings, to register with the Department of Industrial Relations (DIR). V & A Flooring Inc is registered, so we can bid and work on those projects.",
      },
    ],
  },
];

export const allFlooringQuestions: Faq[] = flooringQuestions.flatMap((g) => g.faqs);

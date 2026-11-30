import type { LocalizedText } from "@/lib/types/handbook"

type LocalGovernmentSection = {
  id: string
  title: LocalizedText
}

type LocalizedParagraphs = Partial<Record<"en" | "fr" | "rw", string[]>>

export const localGovernmentTaxSlugs = [
  "immovable-property-tax",
  "tax-on-sale-of-immovable-property",
  "trading-license",
  "rental-income-tax",
] as const

export const localGovernmentSupportSlugs = [
  "fees-levied-by-decentralized-entities",
  "domestic-tax-penalties-and-fines",
  "domestic-tax-centers",
] as const

export const localGovernmentTaxesPage = {
  slug: "local-government-taxes",
  title: {
    en: "Local Government Taxes (LGT)",
    fr: "Impots des administrations locales (LGT)",
    rw: "Imisoro y'inzego z'ibanze (LGT)",
  },
  intro: {
    en: [
    `These are the Taxes and fees levied by decentralised entities commonly known as Local Government Taxes (LGT). They are  collected by RRA on behalf of districts and the City of Kigali. `,

    ],
  } satisfies LocalizedParagraphs,
  lastUpdated: {
    en: "This page was last updated on: 05/03/2026",
    fr: "Cette page a ete mise a jour le : 05/03/2026",
    rw: "Iyi paji iherukaga kuvugururwa ku wa: 05/03/2026",
  },
  detailsLinkLabel: {
    en: "Find details here.",
    fr: "Trouvez les details ici.",
    rw: "Reba ibisobanuro hano.",
  },
}

export const localGovernmentTaxSections: LocalGovernmentSection[] = [
  {
    id: "types-of-taxes-levied-by-decentralised-entities",
    title: {
      en: "Types of taxes levied by decentralised entities",
      fr: "Types d'impots preleves par les entites decentralisees",
      rw: "Ubwoko bw'imisoro y'inzego zegerejwe abaturage",
    },
  },
  {
    id: "registration",
    title: {
      en: "Registration",
      fr: "Enregistrement",
      rw: "Kwiyandikisha",
    },
  },
  {
    id: "related-fees-and-taxpayer-support",
    title: {
      en: "Related fees and taxpayer support",
      fr: "Frais connexes et assistance aux contribuables",
      rw: "Amahoro ajyanye n'ubufasha ku basora",
    },
  },
  {
    id: "declaration-system",
    title: {
      en: "Declaration system",
      fr: "Systeme de declaration",
      rw: "Uburyo bwo kumenyekanisha",
    },
  },
]

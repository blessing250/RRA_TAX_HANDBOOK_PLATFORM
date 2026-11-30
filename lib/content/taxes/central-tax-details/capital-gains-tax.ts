import {
  centralTaxLastUpdated,
  type CentralTaxDetailPage,
} from "@/lib/content/taxes/central-tax-details/shared"

export const capitalGainsTaxDetail: CentralTaxDetailPage = {
  slug: "capital-gains-tax",
  title: {
    en: "Capital Gains Tax",
    fr: "Impot sur les gains en capital",
    rw: "Umusoro ku nyungu z'umutungo",
  },
  intro: {
    en: [
       `Capital Gains Tax applies to the profit from the sale or transfer of shares, licenses, debt instruments, options, guarantees and similar assets.`,
        `Capital Gains Tax ensures that shareholders pay tax on the income gained at the point of sale of these assets.`,
        `The tax on profit from the sale of shares is withheld, declared and paid by the company whose shares were sold.`
    ],
  },
  sections: [
    {
      id: "tax-rates",
      title: { en: "Tax rates", fr: "Taux d'imposition", rw: "Ibipimo by'umusoro" },
      content: {
        en: [
      `The tax rate of Capital Gains is 10% charged on the basis of the profit from the sale of shares, licenses, debt instruments, options, guarantees and similar assets where profit equals sale price minus purchase price. `,
     ],
      },
    },
    {
      id: "declaration",
      title: { en: "Declaration", fr: "Declaration", rw: "Kumenyekanisha" },
      content: {
        en: [
            `Capital Gains tax must be declared and paid by the 15th of the month after the transaction was made.`,

        ],
      },
    },
  ],
  lastUpdated: centralTaxLastUpdated,
}

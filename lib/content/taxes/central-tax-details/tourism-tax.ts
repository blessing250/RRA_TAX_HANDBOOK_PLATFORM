import {
  centralTaxLastUpdated,
  type CentralTaxDetailPage,
} from "@/lib/content/taxes/central-tax-details/shared"

export const tourismTaxDetail: CentralTaxDetailPage = {
  slug: "tourism-tax",
  title: {
    en: "  Tourism Tax on Accommodation",
    fr: "Taxe touristique sur l'hébergement",
    rw: "Umusoro ku bukerarugendo ku byerekeye icumbi",
  },
  intro: {
    en: [
      `Tourism Tax is a levy paid on accommodation service, which consists of providing a room or place to sleep or rest.	`,
    ],
  },
  sections: [
    {
      id: "tax-rates",
      title: { en: "Tax rates", fr: "Taux d'imposition", rw: "Ibipimo by'umusoro" },
      content: {
        en: [
       ` The rate of the tourism tax on accommodation is set at 3% of the amount paid or payable for accommodation, exclusive of value added tax`,
        ],
      },
    },
    {
      id: "obligations",
      title: { en: "Obligations", fr: "Obligations", rw: "Inshingano" },
      content: {
        en: [
         `A provider of room or place to sleep or rest has the following obligations:`,
          `<ul>`,
             `<li>	To register for the tourism tax on accommodation with the Tax Administration.</li>`,
            `<li>To charge the tourism tax on accommodation.</li>`,
            `<li>	To declare and remit the tourism tax on accommodation to the Tax Administration by the 15th of each month.</li>  `,
          `</ul>`,
        ],
      },
    },
    {
      id: "registration",
      title: { en: "Registration", fr: "Registration", rw: "Kwiyandikisha" },
      content: {
        en: [
          `The taxpayer offering accommodation services has to register the property type. It is done through the<a href="https://etax.rra.gov.rw" target="_blank"> E-Tax system</a>. Refer to the user guides section`,
          
        ],
      },
    },
    
    {
      id: "declaration",
      title: { en: "Declaration", fr: "Declaration", rw: "Kumenyekanisha" },
      content: {
        en: [
         `The declaration process for Tourism Tax is the same as for other Taxes. The ‘Tourism’ tab must be completed, validated and saved as normal.`,
       
        ],
      },
    },
  ],
  lastUpdated: centralTaxLastUpdated,
}

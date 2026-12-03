import {
  localTaxLastUpdated,
  type LocalTaxDetailPage,
} from "@/lib/content/taxes/local-tax-details/shared"

export const rentalIncomeTaxDetail: LocalTaxDetailPage = {
  slug: "rental-income-tax",
  title: {
    en: "Rental Income Tax",
    fr: "Impot sur les revenus locatifs",
    rw: "Umusoro ku bukode",
  },
  intro: {
    en: [
        `Rental Income Tax is a tax levied on the income generated from immovable properties.`,

    ],
  },
  sections: [
    {
      id: "registration",
      title: { en: "Registration", fr: "Registration", rw: "Kwiyandikisha" },
      content: {
        en: [
   ` Any person or business who is not subject to corporate income tax and who receives income from a rented immovable property located in Rwanda, is required to register for Rental Income Tax at RRA.`,
   ],
      },
    },
    {
      id: "taxable-income-for-rental-income-tax",
      title: { en: "Taxable income for Rental Income Tax", fr: "Revenu locatif imposable", rw: "Inyungu y'ubukode isoreshwa" },
      content: {
        en: [
          `Rental Income Tax is not charged on the total (gross) rental income. It allows possible expenses aimed at maintaining the rented property.`,
          `The taxable rental income is determined by deducting from gross rental income 50% considered as the expenses incurred for upkeep of the property plus actual bank interest paid from the beginning of the rental period within the tax period.`,

        
        ],
      },
    },
    {
      id: "rental-income-tax-rates",
      title: { en: "Rental Income Tax rates", fr: "Taux de l'impot locatif", rw: "Ibipimo by'umusoro ku bukode" },
      content: {
        en: [
          `The tax rates for each tax bracket are:`,
          {
            type: "table",
            headers: ["Annual taxable income", "Marginal tax rate"],
            rows: [
              ["Below FRW 180,000", "0%"],
              ["Between FRW 180,001 to 	FRW 1,000,000", "20%"],
              ["Above FRW 1,000,001", "30%"],
            ],
          },
            `<blockquote>
            <strong>Example</strong>, 
              <p>Lucie rents a house to tenants in the year 2019. She receives gross rental income of FRW 4,800,000 during the tax year. She does not have a bank loan for that house. Her taxable income in 2019 is therefore:</p>
              <p>FRW 4,800,000 * 50% = FRW 2,400,000.</p>
             <p> Based on her taxable rental income of FRW 2.4 million, the Rental Income Tax due can be calculated as:</p>
             <p> (FRW 180,000 * 0%) + (FRW 820,000 * 20%) + (FRW 1,400,000 * 30%) = FRW 0 + FRW 164,000 + FRW 420,000 = FRW 584,000.</p>
              </blockquote>`,
              `<blockquote>
              <strong>Example</strong>
              <p>Rukundo rents a house to tenants in the year 2019. He receives gross rental income of FRW 4,800,000 during the tax year. He has a bank loan for that house, and paid FRW 400,000 interest in the year 2019.</p>
               <p>His taxable rental income in 2019 is:</p>
               <p>FRW 4,800,000 * 50% – FRW 400,000 = FRW 2,000,000.</p>
                <p> Based on his taxable rental income of FRW 2 million, the Rental Income Tax due can be calculated as:</p>
                <p> (FRW 180,000 * 0%) + (FRW 820,000 * 20%) + (FRW 1,000,000 * 30%) = FRW 0 + FRW 164,000 + FRW 300,000 = FRW 464,000.</p>
                </blockquote>`,
        ],
      },
    },
    {
      id: "declaration",
      title: { en: "Declaration", fr: "Declaration", rw: "Kumenyekanisha" },
      content: {
        en: [
            `Rental Income Tax is required to be declared and paid on an annual basis. The tax period is the calendar year, from 1st January until 31st December. Thus, the deadline to declare and pay Rental Income Tax is 31st January of the following year.`,
            `<blockquote>
            <strong>Example</strong>
             <p>Lucie must declare and pay her annual Rental Income Tax declaration for the 2019 tax period, from 1st January 2019 until 31st December 2019, by the deadline of 31st January 2020.</p>
          </blockquote>`,
             ],
      },
    },
    {
      id: "rental-contracts",
      title: { en: "Rental contracts", fr: "Contrats de location", rw: "Amasezerano y'ubukode" },
      content: {
        en: [
             `The taxpayer is required to submit the rental contract, signed by the taxpayer and the tenant, to RRA within fifteen (15) days from the date the contract was signed. `,
             `In the event of any amendment or termination of the rental contract, the taxpayer is required to notify RRA within 15 days, and submit the amended rental contract.`,
        ],
      },
    },
  ],
  lastUpdated: localTaxLastUpdated,
}

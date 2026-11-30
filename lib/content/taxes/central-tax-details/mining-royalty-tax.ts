import {
  centralTaxLastUpdated,
  type CentralTaxDetailPage,
} from "@/lib/content/taxes/central-tax-details/shared"

export const miningRoyaltyTaxDetail: CentralTaxDetailPage = {
  slug: "mining-royalty-tax",
  title: {
    en: "Mining Royalty Tax",
    fr: "Redevance miniere",
    rw: "Umusoro ku bucukuzi bw'amabuye y'agaciro",
  },
  intro: {
    en: [
      `Mining Royalty Tax is a tax withheld from local mining operators by either a domestic mineral processing facility or an individual/entity exporting minerals from Rwanda. `,
      `Mining Royalty Tax is a type of withholding tax but cannot be claimed back in Income Tax declarations.`,

    ],
  },
  sections: [
    {
      id: "registration",
      title: { en: "Registration", fr: "Registration", rw: "Kwiyandikisha" },
      content: {
        en: [
        `Any taxpayer who qualifies to be a local mineral processing facility or a person who exports minerals from Rwanda must register for Mining Royalty Tax. `,
        `However, if the miner and the exporter constitute the same operator, this person pays both the Mining Royalty Tax and Export Tax at the time of export.`,
      `It is important to note that all mining companies operating in Rwanda are required to have a valid license issued by Rwanda Mines, Petroleum and Gas Board (RMB).`,

        ],
      },
    },
    {
      id: "valuation-method-of-mining-royalty-tax",
      title: {
        en: "Valuation method of Mining Royalty Tax",
        fr: "Methode d'evaluation de la redevance miniere",
        rw: "Uburyo bwo kugena agaciro k'umusoro ku bucukuzi",
      },
      content: {
        en: [
       `There are two types of valuation method for Mining Royalty Tax: norm value and gross value.`,
        `Norm value means the value of minerals on the international market as at the date of grant to the dealer in minerals of a certificate for the sale of such minerals, excluding processing costs approved by the competent authority.`,
         `Gross Value means the value of minerals before deducting expenses associated with the processing thereof in a local mineral processing facility.`,

        ],
      },
    },
    {
      id: "tax-rates-per-minerals-category",
      title: {
        en: "Tax rates per minerals category",
        fr: "Taux par categorie de minerais",
        rw: "Ibipimo by'umusoro hakurikijwe ubwoko bw'amabuye",
      },
      content: {
        en: [
       `The rates of Mining Royalty Tax depend upon the type of minerals. RRA considers six different types of minerals:`,
       `<ul>`, 
     `<li>  	2% of the norm value for the mineral category of base metals.</li>`,
      ` <li>  	3% of the norm value for the category of gemstones.</li>`,
       `  <li> 	2% of the norm value for the category of platinum group metals.</li>`,
        `  <li>	1% of the norm value for the category of rare earth elements.</li>`,
        ` <li>	2% of the norm value for the category of energy minerals.</li>`,
        ` <li>	0.5% of the norm value for the category of gold. </li> `,
        `</ul>`,
      ],
      },
    },
    {
      id: "declaration",
      title: { en: "Declaration", fr: "Declaration", rw: "Kumenyekanisha" },
      content: {
        en: [
         ` Mining Royalty Tax are declared and paid on a monthly basis. A taxpayer declares and pays any mining royalty tax that he or she has withheld within 15 days following the month in which the tax was withheld.`,
         `The declaration process for Mining Royalty Tax is done through <a href="https://etax.rra.gov.rw/" target="_blank">E-Tax system</a>`,
         
        ],
      },
    },
  ],
  lastUpdated: centralTaxLastUpdated,
}

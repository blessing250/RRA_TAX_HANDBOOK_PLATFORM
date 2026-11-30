import {
  centralTaxLastUpdated,
  type CentralTaxDetailPage,
} from "@/lib/content/taxes/central-tax-details/shared"

export const exciseDutyDetail: CentralTaxDetailPage = {
  slug: "excise-duty",
  title: {
    en: "Excise Duty",
    fr: "Droits d'accise",
    rw: "Amahoro ku bicuruzwa byihariye",
  },
  intro: {
    en: [
    `The excise duty is levied on some imported products, products manufactured in Rwanda and services supplied in Rwanda.`,
      `See the list of excisable products and services and corresponding tax rates <a href= \" https://www.rra.gov.rw/fileadmin/user_upload/Law_on_Excise_Duty_May_2025.pdf">here </a> , `,
    ],
  },
  sections: [
    {
      id: "registration",
      title: { en: "Registration", fr: "Registration", rw: "Kwiyandikisha" },
      content: {
        en: [
      `Any manufacturer or importer of a product that is subject to Excise Duty by the law is required to register, declare and pay the Excise Duty. `,
        ],
      },
    },
    {
      id: "obligations-of-taxpayers-registered-for-excise-duty",
      title: {
        en: "Obligations of taxpayers registered for Excise Duty",
        fr: "Obligations des contribuables enregistres a l'accise",
        rw: "Inshingano z'abasora amahoro ku bicuruzwa byihariye",
      },
      content: {
        en: [
              `Excise Duty registered taxpayers must:`,
            `<ul>`,
              `<li>Keep registers</li>`,
            `<li>Affix a tax stamp on a taxable product</li>`,
            `<li>Submit to the Tax Administration of a reconciliation statement on the usage of tax stamps</li>`,
              `<li>Keep books of accounts </li>`,
              `</ul>`,
        ],
      },
    },
    {
      id: "valuation-methods-of-excise-duty",
      title: {
        en: "Valuation methods of Excise Duty",
        fr: "Methodes d'evaluation des droits d'accise",
        rw: "Uburyo bwo kugena amahoro ku bicuruzwa byihariye",
      },
      content: {
        en: [
      `The rates of excise duties can be charged on a ‘specific’, ‘ad valorem’ or ‘mixed’ basis as follows: `,
      `<ul>`,
          `<li>A specific Excise Duty charges a certain amount of tax per unit of the product. For example, Excise Duty is charged on premium oil in Rwanda at a rate of FRW 183 per litre. </li>`,
            `<li>An ad valorem Excise Duty charges a percentage of the taxable value of the product. For example, Excise Duty is charged on beer in Rwanda at 65% of the taxable value. </li>`,
           `<li>A mixed Excise Duty charges both a certain amount of tax per unit and as a percentage of the taxable value of the product. For example, Excise Duty is charged on cigarettes in Rwanda at a rate of 36% of the retail price in addition to FRW 230 per pack of 20 individual cigarettes.</li>`,
        ],
      },
    },
    {
      id: "exemptions-for-excise-duty",
      title: { en: "Exemptions for Excise Duty", fr: "Exonerations des droits d'accise", rw: "Ibisonewe amahoro ku bicuruzwa byihariye" },
      content: {
        en: [
             "The following goods are exempt from Excise Duty:",
          `<ul>`,
          `<li>Goods for charitable organizations.</li>`,
          `<li>Vehicles assembled in Rwanda.</li>`,
          `<li>One personal vehicle of a returning Rwandan diplomat.</li>`,
          `<li>One vehicle of a Rwandan returnee or other person returning from a foreign country who fulfils exemption conditions set under customs law.</li>`,
          `<li>Minibuses and buses that carry not less than 14 persons, lorries, single cabin pickups manufactured to carry goods, refrigerating vehicles, tourist vehicles, ambulances, and vehicles designed for persons with disabilities.</li>`,
          `<li>Products which are specifically manufactured for export.</li>`,
         ` <li>Products which are sold to duty free shops and other specific persons legally determined</li>`,
          `</ul>`
        ],
      },
    },
    {
      id: "tax-stamps",
      title: { en: "Tax stamps", fr: "Timbres fiscaux", rw: "Kashe z'umusoro" },
      content: {
        en: [
        ` A tax stamp is a sign affixed on some products subject to Excise Duty to show retailers and consumers that excise duty has been paid.`, 
            `Tax stamps can be purchased (at cost price) from RRA. Call 3004 for details on purchasing tax stamps.
            `,
        ],
      },
    },
    {
      id: "Products-required-to-be-affixed-with-a-tax-stamp",
      title: { en: "Products required to be affixed with a tax stamp", fr: "Produits devant être munis d'un timbre fiscal", rw: "Ibyo kigenga gukora imyaka" },
      content: {
        en: [
          `The following locally manufactured and imported excisable products sold on Rwandan market are required to be affixed with a tax stamp:`,
          `<ul>`,
          `<li> Juice</li>`,
          `<li> Lemonade</li>`,
          `<li> Soda</li>`,
          `<li> Beer</li>`,
          `<li> Wines</li>`,
        `<li> Brandies, liquors and whisky</li>`,
        `<li> Other fermented beverages</li>`,
        `<li> Other alcoholic beverages with local raw material content</li>`,
        `<li> Cigarettes</li>`,
        `</ul>`,
        ],
      },
    },
    {
      id: "declaration-and-payment",
      title: { en: "Declaration and payment", fr: "Declaration et paiement", rw: "Kumenyekanisha no kwishyura" },
      content: {
        en: [
        `Excise Duty is declared on a monthly basis and must be declared and paid within five days after the end of each tax period. `,
          `The declaration process for Excise Duty is similar to other domestic taxes.`,
         ` Once all the Excise Duty annexures have been completed, validated and saved in the folder C:/RRA in the user’s local machine, the taxpayer can return to E-Tax to complete the Excise Duty declaration., see user guides and examples section.`,
          `The Excise Duty declaration requires similar data to the Excise Duty Annexures that have previously been completed. The important distinction is that in the Excise Duty declaration, the total combined values for all transactions during that tax period must be entered. Once all relevant white boxes have been entered, click ‘save’ to calculate the grey boxes automatically.`, 

         `<blockquote>
           <strong>Example </strong>
           <p> Excise declaration is entered below. The Excise Duty due for this taxpayer in this tax period is FRW 192,000. </p>
         </blockquote>`,
         `<div><img src="/images/excise duty declaration.png" alt="Excise duty declaration Form" /></div>`,
         `After saving the Excise Duty declaration form, upload the Excise Duty annexures and then compare with the Excise Duty declaration form.`,
            `Once all the annexures and declaration values are equal, correct and certified, click to ‘Submit’ the declaration. After successfully submitting, this screen will load.`,
            `Click ‘View Acknowledgement Receipt’ to view the RRA reference number and the total tax due that are required for payment. Remember that payment must also be made before the deadline to avoid penalties and fines.`,


        ],
      },
    },
    {
      id: "penalties-for-tax-stamp-non-compliance",
      title: {
        en: "Penalties for tax stamp non compliance",
        fr: "Penalites pour non-conformite aux timbres fiscaux",
        rw: "Ibihano byo kutubahiriza kashe z'umusoro",
      },
      content: {
        en: [
            `  A domestic producer or importer who does not keep:`,
           ` <ul>`,
                `  -	Stamp registers, records or related documents.`,
                `-	Stamp reconciliation statements.`,
                `is subject to an administrative fine between million Rwandan francs (FRW 1,000,000) and two million Rwandan francs (FRW 2,000,000).`,
                 ` <strong>What are the consequences for incorrectly applying tax stamps?</strong>`,
                  `A domestic producer or importer of products who:`,
                    `-	Does not affix tax stamps to appropriate products`,
                      `-	Does not affix tax stamps incorrectly`,
                    `-	Affixes tax stamps to products in a manner contrary to rules set forth by the Authority`,
                      `-	Make an overprint or defaces tax stamps`,
                      `-	Submits an incorrect or incomplete tax stamp reconciliation statement`,
                      `-	Applies tax stamps to products for which they are not intended`,
                        `-	Sells products which are subject to excise duty without tax stamps`,
                           `Is, upon conviction, subject to a fine of between one million Rwandan francs (FRW 1,000,000) and two million Rwandan francs (FRW 2,000,000) or to imprisonment for a term of six (6) months to one (1) year.`,
                        `When the perpetrator of the offence referred to in this Article is a person other than an individual, such a person is liable to a fine of not less than FRW 5,000,000 but not more than FRW 10,000,000. In case of recidivism within a period not exceeding two years, the fine is doubled.`,
            `</ul>`,

        ],
      },
    },
  ],
  lastUpdated: centralTaxLastUpdated,
}

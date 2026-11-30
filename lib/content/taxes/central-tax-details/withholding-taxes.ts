import {
  centralTaxLastUpdated,
  type CentralTaxDetailPage,
} from "@/lib/content/taxes/central-tax-details/shared"

export const withholdingTaxesDetail: CentralTaxDetailPage = {
  slug: "withholding-taxes",
  title: {
    en: "Withholding Taxes",
    fr: "Retenues a la source",
    rw: "Imisoro ifatirwa",
  },
  intro: {
    en: [
      "Withholding taxes are paid on transactions on particular types of income. They are declared and paid by the taxpayer who is the source of the transaction, but on behalf of the recipient.",
      "The recipient is then able to claim the tax paid back in their Income Tax declarations.",
      "Withholding taxes ensure compliance by withholding tax on sources of income that might otherwise be difficult to trace. This increases the fairness of the tax system.",
    ],
  },
  sections: [
    {
      id: "types-of-withholding-taxes",
      title: {
        en: "Types of withholding taxes",
        fr: "Types de retenues a la source",
        rw: "Ubwoko bw'imisoro ifatirwa",
      },
      content: {
        en: [
          `<strong>1. Withholding Tax of 15%</strong>`,
          ` It is withheld and paid on income received by non-registered businesses or registered businesses without proof of their most recent income tax declaration. It applies to the following types of income:`,
          `<ul>`,
           `<li>Interest income.</li>`,
           `<li>Dividend income.</li>`,
           `<li>Royalty income.</li>`,
           `<li>Service fees.</li>`,
           `<li>Performance payments.</li>`,
           `<li>Payments for goods.</li>`,
           `<li>Public tender income.</li>`,
          `</ul>`,
         `<strong>1.1.1 Withholding on interest income</strong>`,
           `Interest income is subject to withholding tax of 15%. Interest income includes income from loans, deposits, guarantees, current accounts, government securities, bonds and negotiable securities. It excludes interest income on deposits held for at least one year.`,
            `However, interest income on securities listed on capital markets and interest arising from investments in listed bonds with a maturity of three years and above can be withheld from Rwandan or EAC citizen registered taxpayers at the rate of 5%. `,
           `<blockquote>
            <strong>Example</strong>  
           <p> Amahoro has a current account with Gorilla Bank Ltd. Gorilla Bank Ltd pays her a gross interest of FRW 40,000 on her savings. As the source of this income, Gorilla Bank Ltd must declare and pay withholding tax on this interest of: FRW 40,000 * 15% = FRW 6,000 This FRW 6,000 is declared and paid to RRA by Gorilla Bank Ltd. Therefore, the net amount that is transmitted by Gorilla Bank Ltd to Amahoro is: FRW 40,000 – FRW 6,000 = FRW 34,000</p>
            <p>The FRW 6,000 withholding tax was withheld by Gorilla Bank Ltd on behalf of Amahoro. Therefore, Amahoro can claim back this amount in Income Tax declarations.</p>
            </blockquote>`,
           `<strong>1.1.2 Withholding on dividend</strong>`,
          `Dividend income is subject to withholding tax of 15%. Dividend income includes any income from shares and similar income distributed by companies.`,
           `However, dividend income from securities listed on capital markets if the beneficiary of the dividend is a resident of Rwanda or EAC citizen is withheld at the rate of 5%. `,
           `<blockquote>
            <strong>Example</strong></i>
            <p>ABC Ltd pays a gross dividend of FRW 125,000 to its shareholder, Lucie. As the source of this income, ABC Ltd must declare and pay withholding tax on this dividend of: FRW 125,000 * 15% = FRW 18,750 This FRW 18,750 is declared and paid to RRA by ABC Ltd. Therefore, the net amount that is transmitted by ABC Ltd to Lucie is: FRW 125,000 – FRW 18,750 = FRW 106,250 The FRW 18,750 withholding tax was withheld by ABC Ltd on behalf of Lucie. Therefore, Lucie can claim back this amount in Income Tax declarations.</p>
            </blockquote>`,
         `<strong>1.1.3 Withholding on royalty income</strong>`,
          `Royalty income is subject to withholding tax of 15%. Royalty income includes all payments of any kind received for the use of, or the right to use:`,
          `<ul>`,
            `<li> On the use of or the right to use any copyright of literary, craftsmanship or scientific work including cinematograph films, films or tapes used for radio or television broadcasting.</li>`,
           `<li> On the use, right to use or exploitation of a trademark or a tradename, a design or a model, a computer application, a software and a patent.</li>`,
            `<li> As the price or consideration of using, or of the right to use industrial, commercial or scientific equipment or for using information concerning industrial, commercial or scientific knowledge or formula.</li>`,
            `<li> On the right to exploit or explore natural resources.</li>`,
          `</ul>`,
          `<strong>1.1.4 Withholding on ‘service fees’</strong>`,
          `Service fees are subject to withholding tax of 15%. Service fees include payments of any kind to any person other than to an employee, in consideration for any service of a managerial, technical or consultancy nature.`,
          `Managerial services involve activities related to scoping or improving how a business is run, as opposed to the actual day-to-day activities involved in running the business.`,
          `Technical services involve activities where skills or knowledge related to a technical field are required for the provision of goods and services.`,
          `Consultancy services involve the provision of advice by experts, professionals or consultants in particular fields, typically of a short-term nature of less than one year. This can overlap with managerial and technical services as these can also be provided by a consultant.`,
          `Lastly, board members allowance attracts 30% withholding tax.`,
           `The rates of withholding tax on service fees can be affected by Double Taxation Agreements (DTAs) signed with other countries. `,
           `<blockquote>
          <strong> Example</strong>
          <p>Innocent is hired by XYZ Business Ltd as a technical consultant on a short-term contract. Innocent’s gross income for this contract is FRW 3,500,000. As the source of this income, XYZ Business Ltd must declare and pay withholding tax on this income of: FRW 3,500,000 * 15% = FRW 525,000 This FRW 525,000 is declared and paid to RRA by XYZ Business Ltd. Therefore, the net amount transmitted by XYZ Business Ltd to Innocent is: FRW 3,500,000 – FRW 525,000 = FRW 2,975,000</p>
          <p>The FRW 525,000 withholding tax was withheld by XYZ Business Ltd on behalf of Innocent. Therefore, Innocent can claim back this amount in Income Tax declarations.<p>
          </blockquote>`,
          `<strong>1.1.5 WHT on ‘performance payment’</strong>`,
          `Performance payments are subject to withholding tax of 15%. Performance payments include payments of any kind made to an artist, musician or sportsperson for a performance in Rwanda. This is irrespective of whether the payments are made directly or through an entity that is not resident in Rwanda.`,
             `<strong>1.1.6 WHT on ‘payments for goods and services supplied by non-registered taxpayers</strong>`,
             `Payments of any kind for any goods and services supplied by non-registered taxpayers are subject to withholding tax of 15%. ‘Non-registered taxpayers’ refers to any individual or business without a unique Taxpayer Identification Number (TIN). This includes payments made for goods and services supplied by companies or individuals outside Rwanda that are not registered with RRA.`,
              `<strong>1.1.7 WHT on public tenders payments</strong>`,
                 ` A 15% rate applies if the tender recipient is not registered with the Tax Administration or is registered but has no recent income tax declaration.`,
               `<strong>  I.2. Withholding tax on winnings from gaming activities</strong>`,
              ` A company engaged in gaming activities withholds 25% tax on the difference between the player’s winnings and the amount wagered by the player.`,

             `<strong>1.3 WITHHOLDING TAX OF 3% (WHT 3%)</strong>`,
            ` WHT 3% is required to be withheld and paid by public institutions on payments to the successful bidders of public tenders who are registered and have proof of their recent income tax declaration.`,
           `Tax Compliance Certificate (Quitus Fiscal) holders are not required to have WHT 3% withheld and paid on their behalf.`,
           `<strong>1.4 Other Withholdings</strong>`,
           `<strong> a)	Based on Double Taxation Avoidance Agreement (DTAA)</strong>, withholding tax of 15% can have a reduced rate.`,
            `<strong> b) Based on other considerations: </strong>`,
            `<ul>
            <li> Investments: Withholding on preferential tax (interests, dividend, and royalty) - 0%.</li>
             <li> Taxation of partners in partnership: Withholding on partners. The rate depends on either it is a company – 28% or individual enterprise – following PIT brackets.</li>
              <li> Type of service provided (Commissions – 15%, Board Member Allowance – 30%, Treasury Bonds – 15%, WOP Capital Gain – 10%, and WOP Gaming – 15%).</li>
              <li> Withholding tax of 5% on imports for commercial use, levied on the cost, insurance and freight (CIF) value of goods at customs and is paid before they are released.</li>
             <li> WHT of 18% on VAT, withheld by a public procuring entity on all payments made for taxable goods and services supplied by successful bidders.</li>
             <li> WHT of rates from 0.5% to 3% depending on the type of mineral, withheld by a local mineral processing facility or a person who exports minerals from Rwanda. </li>
             </ul>`,
      
        ],
      },
    },
    {
      id: "registration",
      title: { en: "Registration", fr: "Registration", rw: "Kwiyandikisha" },
      content: {
        en: [
     `Any taxpayer who makes payments of income that are subject to any withholding tax is required to register with the tax administration.`,
        ],
      },
    },
    {
      id: "calculation",
      title: { en: "Calculation", fr: "Calcul", rw: "Kubara" },
      content: {
        en: [
       `Withholding tax is deducted from the payment before the transaction is processed. `,
       `Note that the taxable income excludes any other taxes due on the transaction, such as Value Added Tax (VAT).`,

      ],
      },
    },
    {
      id: "declaration",
      title: { en: "Declaration", fr: "Declaration", rw: "Kumenyekanisha" },
      content: {
        en: [
          `Withholding taxes (WHT 15% and WHT 3%) are each declared and paid on a monthly basis.`,
         `The withheld tax should be declared and paid to the tax Administration within fifteen (15) days following the month in which the tax was withheld. Declaration is done electronically through the <a href="https://etax.rra.gov.rw/" target="_blank">E-tax system</a>.`,
          `A separate declaration is required for each type of withholding tax (including the different types of income subject to Withholding 15%). `,
          
           ],
         },
    },
    {
      id: "penalties-and-fines",
      title: { en: "Penalties and fines", fr: "Penalites et amendes", rw: "Ibihano n'amande" },
      content: {
        en: [
              `Any penalties and fines are the liability of the withholding agent, meaning the person or entity responsible for declaring and paying the withholding tax on taxable income.`,
              `If a withholding agent fails to deduct the tax at the point of transaction, they remain liable for declaring and paying the withholding tax, including any applicable penalties and fines.`,
                `  However, the withholding agent may recover the principal tax amount from the recipient of the income.`,
                `<strong> Note:</strong> Taxpayers may claim back Withholding taxes that have been withheld and paid on their behalf in Income Tax declarations.`,


        ],
      },
    },
  ],
  lastUpdated: centralTaxLastUpdated,
}

import {
  centralTaxLastUpdated,
  type CentralTaxDetailPage,
} from "@/lib/content/taxes/central-tax-details/shared"

export const gamingTaxesDetail: CentralTaxDetailPage = {
  slug: "gaming-taxes",
  title: {
    en: "Gaming Taxes",
    fr: "Taxes sur les jeux",
    rw: "Imisoro ku mikino",
  },
  intro: {
    en: [
      `A company engaged in gaming activities, excluding the national lottery, is subject to a tax of 40% calculated based on the difference between the total amount wagered and the winnings awarded.`,
      `On the other hand, the company withholds 25% tax on the difference between the player’s winnings and the amount wagered by the player.`,
       `<blockquote>
         <strong> Example on Gaming Tax </strong>
             <p> Rukundo places a bet of FRW 24,000 with ABC Betting Ltd. He loses the bet. Therefore, his gambling proceeds are equal to:<p>
             <p> FRW 0 (winnings) – FRW 24,000 (amount invested) = FRW -24,000</p>
              <p>As the gambling proceeds are negative, the taxpayer is required to declare and pay Gaming Tax. ABC Betting Ltd is required to pay Gaming Tax of:</p>
              <p>FRW 24,000 * 40% = FRW 9,600</p>
              <p>This FRW 9,600 is declared and paid by ABC Betting Ltd. ABC Betting Ltd.</p>    
              <strong>Example on WOP on Gaming</strong>
              <p>Lucie cashes in FRW 160,000 with Rwanda Casinos Ltd. She plays blackjack and cashes out FRW 280,000 (including her initial buy-in). Therefore, her gambling proceeds are equal to:</p>
              <p>FRW 280,000 – FRW 160,000 = FRW 120,000</p>
              <p>As the gambling proceeds are positive, the taxpayer is required to declare and pay WOP-Gaming. Rwanda Casinos Ltd is required to withhold WOP-Gaming of:</p>
              <p>FRW 120,000 * 25% = FRW 30,000</p>
              <p>Therefore, the net amount that is transmitted by Rwanda Casinos Ltd to Lucie is:</p>
              <p>FRW 280,000 – FRW 30,000 = FRW 250,000</p>
              <p>The FRW 30,000 WOP-Gaming was withheld by Rwanda Casinos Ltd on behalf of Lucie.</p>
             </blockquote>`,


    ],
  },
  sections: [
    {
      id: "registration",
      title: { en: "Registration", fr: "Registration", rw: "Kwiyandikisha" },
      content: {
        en: [
         `Any operator of gaming activities is required to register for both Gaming Tax and WOP-Gaming.`,

        ],
      },
    },
    {
      id: "declaration",
      title: { en: "Declaration", fr: "Declaration", rw: "Kumenyekanisha" },
      content: {
        en: [
         `Both Gaming Tax and WOP-Gaming are declared and paid on a monthly basis. The declaration must be submitted and paid within fifteen (15) days of the end of the tax period in which the payment was made. `,
       ` Gaming Tax (40%) and Withholding Tax of 25% on Gambling Proceeds (WOP-Gaming) must each be declared separately, but in a similar manner through<a href="https://etax.rra.gov.rw/" target="_blank"> E-Tax system</a>.`,

   ],
      },
    },
    {
      id: "gaming-taxes-penalties-and-fines",
      title: {
        en: "Gaming Taxes penalties and fines",
        fr: "Penalites et amendes sur les taxes de jeux",
        rw: "Ibihano n'amande ku misoro y'imikino",
      },
      content: {
        en: [
             `The penalties and fines for gaming taxes are similar to other domestic taxes. This includes penalties and fines for:`,
        `<ul>`,
            `  -          Late declaration.`,
             ` -          Late payment.`,
             ` -          Declaring less than the correct tax due.`,
           
          `<ul>`,
        ],
      },
    },
  ],
  lastUpdated: centralTaxLastUpdated,
}

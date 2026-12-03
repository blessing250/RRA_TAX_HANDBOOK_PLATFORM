import {
  localTaxLastUpdated,
  type LocalTaxDetailPage,
} from "@/lib/content/taxes/local-tax-details/shared"

export const tradingLicenseDetail: LocalTaxDetailPage = {
  slug: "trading-license",
  title: {
    en: "Trading license Tax",
    fr: "Licence commerciale",
    rw: "Icyangombwa cy'ubucuruzi",
  },
  intro: {
    en: [
       `The trading licence tax is paid by any person before starting a business within a district.`,

    ],
  },
  sections: [
    {
      id: "tax-period",
      title: { en: "Tax period", fr: "Periode fiscale", rw: "Igihe cy'umusoro" },
      content: {
        en: [
                `The trading license can be declared and paid either annually or quarterly. The tax period starts on January 1st and end on December 31st.` ,
                `If taxable activities begin during a calendar year, the taxpayer may pay the Trading Licence Tax for the remaining months of the year, including the month in which the activities began.`,
                `<blockquote>
            <strong>Example</strong>
                  <p>Ubumwe opens a small shop in Musanze in March 2024. The tax due for the full tax year for ‘other profit-oriented’ activities is FRW 120,000. However, as Ubumwe is only in business for ten out of the twelve months that year, his Trading License Tax due is:
                  FRW 120,000 * 10/12 = FRW 100,000</p>
                  </blockquote>`,

                `If taxable activities end during a calendar year and the taxpayer has already paid the full Trading Licence Tax for the year, the taxpayer may be entitled to a refund, subject to an audit, for the remaining months of the year, excluding the month in which the activities ended or changed.`,
                `However, taxpayers conducting regular seasonal or periodic activities must pay the full Trading Licence Tax for the entire calendar year, even if the taxable activities do not take place throughout the year. `,
                ],
      },
    },
    {
      id: "registration",
      title: { en: "Registration", fr: "Registration", rw: "Kwiyandikisha" },
      content: {
        en: [
          `Once a business is registered through RDB, it is automatically registered for the Trading Licence Tax with RRA. `,
        ],
      },
    },
    {
      id: "exemptions",
      title: { en: "Exemptions", fr: "Exonerations", rw: "Ibisonewe" },
      content: {
        en: [
          ` Exemptions from trading licence tax applies to:`,
          `<ul>`,
              `-          Non-commercial public institutions.`,
             `-          Micro-enterprises and small businesses during the first two years following their establishment.`,
           `<ul>`,
           `<blockquote>
           <strong>Example</strong>
            <p> Footie Fun Pub was established on 1 April 2023. As the pub is considered a small enterprise, it will be exempted from Trading License Tax</p>
            <p>- from 1st April to 31st December 2023</p>
            <p>- from 1st January to 31st December 2024 </p>
            <p>- from 1st January to 31st March 2025.</p>
            <p>By 7th April 2025, Footie Fun Pub will need to declare and pay Trading License Tax for April to December 2025. The deadline for declaring and paying Trading License Tax for 2025 will be 31st March 2025.</p>
            </blockquote>`,

        ],
      },
    },
    {
      id: "trading-license-calculation",
      title: { en: "Trading license calculation", fr: "Calcul de la licence commerciale", rw: "Kubara icyangombwa cy'ubucuruzi" },
      content: {
        en: [
          `The trading license tax is calculated based on the turnover that includes sales from the EBM system and other sales for the period of January to December of the previous year. For other business oriented activities whose turnover is below Frw 2.000.000 and others which are not registered on income tax, the trading license is determined based on location (urban or rural).`,
           `<strong>Trading license rates are determined as follows:</strong>`,

          {
            type: "table",
            headers: ["Turnover range (FRW)", "Annual tax due / quarterly tax due (FRW)"],
            rows: [
              ["50 billion and above", "2,000,000/500,000"],
              ["From  25,000,000,000 to 50,000,000,000", "1,500,000/375,000"],
              ["From 1,000,000,000 to 25,000,000,000", "1,000,000/250,000"],
              ["From 200,000.000 to 1,000,000,000", "500,000/125,000"],
              ["From 20,000,000 to 200,000.000", "280,000/70,000"],
              ["From 12,000,000 to  20,000.000", "160,000/40,000"],
            ],
          },
          {
            type: "table",
            headers: ["Other profit-oriented activity", "Amount to be paid (FRW)"],
            rows: [
              ["Profit-oriented activities not registered on income tax, in urban zone.", "60,000/15,000"],
              ["Profit-oriented activities not registered on income tax, in rural zone", "30,000/7,500"],
              ["Individual transport activities by vehicle", "40,000/40,000"],
              ["Transport activities by boat", "20,000/5,000"],
              ["Transport activities by motor cycle", "8,000 / 2,000"],
            ],
          },
          `<blockquote>
          <strong>Example</strong>
           <p> Intare is a moto driver based in Remera, Kigali. The trading licence tax due for the full tax year for ‘Transport activities on motorcycles’ is FRW 8,000.</p>
          </blockquote>`,


        `<strong> a) Trading license tax calculation for the head office and branches</a>`,
        `<ul>`,
        `<li><strong>Head Office & Multi-District Branches:</strong>File a separate declaration and pay based on the previous year's turnover for both the head office and each branch.</li>`,
        `<li><strong>Branches Lacking Turnover Data:</strong>Calculate the tax using the head office's turnover if a branch has no measurable turnover.</li>`,
        `<li><strong>Branches in the Same District:</strong>Pay a single tax based entirely on the head office's turnover when all branches reside in the same district.</li>`,
        `<li><strong>Base Branches in Different Districts: </strong>Base the tax calculation on the turnover of the single branch that generated the highest turnover</li>`,
        `<li><strong>Vehicles & Motorboats: </strong>Exempt from location-based grouping rules; tax must be paid individually for each profit-oriented motor vehicle, motorcycle, or motorboat. </li>`,
        `<li><strong>Multiple Activities (Same Premises): </strong>Pay the tax only once if multiple activities operate through the same company at identical premises.</li>`,
        `<li><strong>Multiple Activities (Different Buildings): </strong>File a separate declaration for each business activity if operations take place across different buildings.</li>`,
        `</ul>`,
        `<blockquote>
        <strong>Example</strong> 
          <p>Lucie has a supermarket business. She has a warehouse where goods are kept, two shops in the same district where goods are sold. Lucie does not have to declare and pay Trading License Tax for the warehouse, but is required to declare and pay a single Trading License Tax for both shops. In case the two shops are located in different districts, each shop shall pay a separate trading licence tax. This also applies if the two are carrying different activities either in the same district or more than one district.</p>
          <p>Assume that Lucie owns a truck facilitating delivery of goods:</p>
          <p>If the truck is in Lucie’s business financial statements, this truck doesn’t pay trading licence tax. However, this truck pays trading licence tax if it is not in the financial statement.</p>
          </blockquote>`,



        ],
      },
    },
    {
      id: "declaration-and-payment",
      title: { en: "Declaration and payment", fr: "Declaration et paiement", rw: "Kumenyekanisha no kwishyura" },
      content: {
        en: [
          `The Trading License Tax is declared via the<a href="https://localgov.rra.gov.rw/rlgmsHome" target="_blank"> LGTMS</a>.`,
          `For the annual basis, the deadline to declare and pay Trading License Tax is 31st January of the same year. `,
          `For quarter basis, the deadline to declare and pay Trading License Tax by is the end of the first month of the concerned quarter:`,

          {
            type: "table",
            headers: ["Quarter", "Period", "Due date"],
            rows: [
              ["Quarter 1", "From 1 January to 31 March", "31 January"],
              ["Quarter 2", "From 1 April to 30 June", "30 April"],
              ["Quarter 3", "From 1 July to 30 September", "31 July"],
              ["Quarter 4", "From 1 October to 31 December", "31 October"],
            ],
             },
             `<blockquote>
            <strong>Example</strong>
             <p>Amahoro must declare and pay Trading License Tax to authorise her business activities during the 2023 tax period, from 1st January 2023 until 31st December 2023, by the deadline of 31st January 2023.<p>
             </blockquote>`,
         
        ],
      },
    },
    {
      id: "trading-license-tax-certificate",
      title: { en: "Trading License Tax Certificate", fr: "Certificat de licence commerciale", rw: "Icyemezo cy'icyangombwa cy'ubucuruzi" },
      content: {
        en: [
         `After declaring and paying Trading License Tax, taxpayers can print a Trading License Tax certificate.`,

        ],
      },
    },
  ],
  lastUpdated: localTaxLastUpdated,
}

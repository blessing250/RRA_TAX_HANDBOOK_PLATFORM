import {
  centralTaxLastUpdated,
  type CentralTaxDetailPage,
} from '@/lib/content/taxes/central-tax-details/shared';

export const vatDetail: CentralTaxDetailPage = {
  slug: 'value-added-tax',
  title: {
    en: 'Value Added Tax (VAT)',
    fr: 'Taxe sur la valeur ajoutee (TVA)',
    rw: 'Umusoro ku nyongeragaciro (VAT)',
  },
  intro: {
    en: [
      `VAT is a tax on goods and services. The final consumer pays the tax, but businesses collect and pay it to RRA on the consumer’s behalf.`, 

        `The normal rate of VAT is 18%. However, there are some goods and services that are exempt or zero-rated for VAT because they have benefits to the rest of the economy.`,

    ],
  },
  sections: [
    {
      id: 'vat-registration',
      title: { en: 'VAT Registration', fr: 'Registration TVA', rw: 'Kwiyandikisha kuri VAT' },
      content: {
        en: [
          `A taxpayer must register for VAT if their turnover is above FRW 20,000,000 for any twelve-month period, or above FRW 5,000,000 for three consecutive months. This includes all taxable, exempt and zero-rated sales.`,

         ` In addition, any taxpayer may choose to register for VAT voluntarily.`, 

        ],
      },
    },
    {
      id: 'obligations-of-vat-registered-taxpayers',
      title: {
        en: 'Obligations of VAT registered taxpayers',
        fr: 'Obligations des contribuables TVA',
        rw: "Inshingano z'abiyandikishije kuri VAT",
      },
      content: {
        en: [
          `  VAT registered taxpayers must:`,
          `<ul>
           <li>	Use an Electronic Invoicing System (EBM), to issue invoices on every transaction.</li>
           <li>	Submit a monthly or quarterly VAT declaration within fifteen days after the end of the tax period.</li>
          </ul>`,
        ],
      },
    },
    {
      id: 'goods-and-services-taxable-for-vat',
      title: {
        en: 'Goods and services taxable for VAT',
        fr: 'Biens et services soumis a la TVA',
        rw: 'Ibicuruzwa na serivisi bisoreshwa VAT',
      },
      content: {
        en: [
           `All goods supplied by a taxpayer in Rwanda are taxable except the ones which are exempted.`,
        ],
      },
    },
    {
      id: 'goods-and-services-zero-rated-for-vat',
      title: {
        en: 'Goods and services that are zero-rated for VAT',
        fr: 'Biens et services au taux zero',
        rw: 'Ibicuruzwa na serivisi bifite VAT ya 0%',
      },
      content: {
        en: [
          ` Zero-rated for VAT means the customer pays 0% VAT, but the business can still claim back the VAT it paid on its purchases or expenses. `,
          `The list of zero-rated goods and services, detailed in Article 7 of Law N°049/2023 of 05/09/2023, is:`,

          `<ul>`,
          `<li>Exported goods and their auxiliary services, including those that are already exempted.</li>`,
          `<li>Exported services.</li>`,
          `<li>Minerals sold on the domestic market.</li>`,
          `<li>International transportation services of goods entering Rwanda and transportation services of goods in transit in Rwanda to other countries and related services.</li>`,
          `	<li>Commission fee charged to a tourist for all-inclusive tour package booking service.</li>`,
          `<li>Goods sold in the shops that are exempted from tax as provided for by the law governing customs.</li>`,
          `<li>Goods supplied in the shop intended for persons working in such security organs as provided for by the legislation governing such a shop.</li>`,
          `<li>Goods and services intended for special categories of persons that are used in their missions:</li>`,
          `<ul>`,
          `<li> Diplomats accredited to Rwanda. </li>`,
          `<li> International organisations having signed agreements with the Republic of Rwanda.</li>`,
          `<li> Local on-governmental organizations to which goods and services are donated and acquired through funding by countries or international organizations having signed agreements with the Republic of Rwanda.</li>`,
          `<li> Pojects funded by partners having signed agreements with the Republic of Rwanda.</li>`,
          `<li> Locally assembled electric automotive vehicles, hybrid automotive vehicles, relevant batteries and their electric charging station equipment.</li>`,
          `</ul>`,
          `</ul>`,
        ],
      },
    },
    {
      id: 'goods-and-services-exempted-from-vat',
      title: {
        en: 'Goods and services exempted from VAT',
        fr: 'Biens et services exoneres de TVA',
        rw: 'Ibicuruzwa na serivisi bisonewe VAT',
      },
      content: {
        en: [
          `VAT exemption means VAT is not charged to the customer and the business cannot claim back the VAT input.`,
          `For the list of exempt goods and services, refer to this<a href="https://www.rra.gov.rw/fileadmin/user_upload/Law_amending_the_2023_VAT_law___May_2025.pdf" target="_blank"> link</a>.`,


        ],
      },
    },
   
    {
      id: 'vat-reverse-charge',
      title: { en: 'VAT Reverse Charge', fr: 'Autoliquidation de TVA', rw: 'VAT reverse charge' },
      content: {
        en: [
          `A taxpayer who acquires a service from a person who is outside Rwanda is considered as if he or she has received a
            taxable service and an output tax from that person who resides outside Rwanda.`,

            `Recipients of foreign services which are not available in Rwanda are allowed to deduct input tax from output tax.`,

           ` The taxpayer who wants to acquire a service not available in Rwanda must request for authorization from the Ministry of Finance and Economic Planning.`,

        ],
      },
    },
    {
      id: 'vat-retained-by-public-institutions',
      title: {
        en: 'VAT Retained by Public Institutions',
        fr: 'TVA retenue par les institutions publiques',
        rw: "VAT ifatirwa n'inzego za Leta",
      },
      content: {
        en: [
           `Government and public institutions must withhold 18% VAT on all taxable supplies within public tenders. `,
          `The taxpayer who has won the tender is required to declare the taxable supplies as output VAT, but can offset the VAT Retained by Public Institutions. The VAT is paid by the public institution on behalf of the taxpayer. `,
          `The taxpayer must keep proof that this VAT was withheld.`,
          `The public institution must pay the VAT to RRA by the fifteenth day of the following month, from the date of the invoice, as with regular VAT payments.`,

        ],
      },
    },
    {
      id: 'vat-refund',
      title: { en: 'VAT refund', fr: 'Remboursement TVA', rw: 'Gusubizwa VAT' },
      content: {
        en: [
          ` If the input tax exceeds the output tax, the excess tax is refunded to the taxpayer within 30 days, calculated from the day following the date of declaration, unless a comprehensive audit is conducted.`,
            `In that case, the input tax is refunded within 30 days, calculated from the day following the date on which the audit report is issued.`,
            `The refundable VAT must be claimed within the relevant taxable period.`,

        ],
      },
    },
    {
      id: 'declaration',
      title: { en: 'Declaration', fr: 'Declaration', rw: 'Kumenyekanisha' },
      content: {
        en: [
          `VAT is declared and paid on a monthly basis. Taxpayers with annual turnover below FRW 200,000,000 may request to declare on a quarterly basis.`,
          `Whether monthly or quarterly, the VAT declaration must be submitted and paid by the 15th of the month following the end of the tax period. `,
          `The declaration is made through <a href="https://etax.rra.gov.rw/" target="_blank">E-Tax</a>.`,

        ],
      },
    },
    {
      id: 'vat-refund-for-privileged-persons',
      title: {
        en: 'VAT Refund for Privileged Persons',
        fr: 'Remboursement TVA pour personnes privilegiees',
        rw: 'Gusubizwa VAT ku bantu bafite uburenganzira bwihariye',
      },
      content: {
        en: [
          `Privileged persons’ refers to:`,
              `<ul>`,
              `<li>Diplomats or individuals on diplomatic missions.</li>`,
             ` <li>Non-governmental organisations (NGOs). </li>`,
              `<li>Inter-governmental organisations (IGOs).</li>`,
             ` <li>Donor-funded projects.</li>`,
              `</ul>`,
           ` Representatives of foreign countries and international organisations are refunded the value added tax on the
            basis of the agreement which the country or international organisation they represent concluded with the Republic of Rwanda.`,

           ` Privileged persons claim refunds online using the<a href="https://etax.rra.gov.rw/" target="_blank"> E-Tax system</a>.`,

        ],
      },
    },
    {
      id: 'payment',
      title: { en: 'Payment', fr: 'Paiement', rw: 'Kwishyura' },
      content: {
        en: [
         `VAT payments can be made via Mobile/Airtel Money, mobile banking, or Internet Banking.`,
        ],
      },
    },
    {
      id: 'vat-penalties',
      title: { en: 'VAT penalties', fr: 'Penalites TVA', rw: 'Ibihano bya VAT' },
      content: {
        en: [
          `Click  <a href=\"https://www.rra.gov.rw/en/domestic-tax-services/value-added-tax/penalties-and-interest"> here to see administrative fines imposed to persons who do not comply with provisions of Value Added Tax.</a>`,
          `The penalties for under-declaration depend on whether the taxpayer rectifies their own tax declaration or whether the taxpayer is found by RRA to have declared less than the correct amount.`,
          `A taxpayer who submits a declaration, and is found by RRA to have declared lower tax due that is at least of 10% of the correct amount but not exceeding 20% of the correct amount, must pay the difference and is subject to:`,
          `  - A fine of 10% of the amount of the understatement`,
          `-  The rate of interests for late payment is fixed as follows:`,
          `<ul>`,
          ` <li> Zero point five per cent (0.5), if the taxpayer has recorded a delay not exceeding six (6) months with respect to the time limit for payment.</li>`,
          `<li>  One per cent (1%), if the taxpayer has recorded a delay of six (6) months in tax payment but not more than twelve (12) months.</li>`,
          `  <li> One point five percent (1.5%), if the taxpayer has recorded a delay of more than twelve (12) months.</li>`,
           `</ul>`,
          ` A taxpayer who submits a declaration, and is found by RRA to have declared lower tax due that is more than 20% of correct amount, must pay the difference and is subject to:`,
          `  -  A fine of 20% of the amount of the understatement.`,
          `- 1.5% interest on a monthly basis. The rate of interests for late payment is fixed as follows:`,
          `<ul>`,
          ` <li> Zero point five per cent (0.5), if the taxpayer has recorded a delay not exceeding six (6) months with respect to the time limit for payment.</li>`,
          `<li> One per cent (1%), if the taxpayer has recorded a delay of six (6) months in tax payment but not more than twelve (12) months.</li>`,
          ` <li> One point five percent (1.5%), if the taxpayer has recorded a delay of more than twelve (12) months.</li>`,
          `</ul>`,
          `A taxpayer who submits a declaration, but realises that they have declared a lower amount due than the correct amount and conducts self-reassessment after the deadline but before notification of an imminent audit, must pay the difference and:`,
          `A fine of:`,
          `<ul>`,
          `<li>  Five percent (5%) of the tax due, if the time limit for declaration and payment has not been exceeded by thirty (30) days.</li>`,
          `<li>Ten percent (10%) of the tax due, if the time limit for declaration and payment has been exceeded by thirty (30) days but not exceeded by sixty (60) days.</li>`,
          `<li> Thirty percent (30%) of the tax due, if the time limit for declaration and payment has been exceeded by sixty (60) days.</li>`,
          `</ul>`,
          `A taxpayer to whom the Commissioner General granted extension for submitting tax declaration is not subject to administrative fine for late payment, unless the taxpayer failed to respect the extension period. However, interests for late payment remain due.`,
          `<strong>Interest, fixed administrative fines and repeat offenders</strong>`,
          `Interest is non-compounding. This means that interest is always on the principal amount, i.e., the tax due, there is no interest charged on interest. Interest is charged from the first day after the tax should have been paid until the day of payment, which is included. Every month that begins is considered as a complete month. The interest cannot exceed 100% of the original tax due.`,
          `If an offence is repeated on another occasion within two years, the fixed administrative fine is doubled. If the offence is repeated on any other occasions within two years, the fixed administrative fine is quadrupled.  Taxpayers are informed by RRA whether they are categorised as small, medium or large taxpayers. `,

        ],
      },
    },
  ],
  lastUpdated: centralTaxLastUpdated,
};

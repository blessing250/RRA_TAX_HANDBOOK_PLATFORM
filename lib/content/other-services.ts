import type { HandbookSection, LocalizedText } from '@/lib/types/handbook';

export const otherServicesPage = {
  slug: 'other-services',
  title: {
    en: 'Other services',
    fr: 'Autres services',
    rw: 'Izindi serivisi',
  },
  summary: {
    en: `This section includes information on paying taxes, business registration, E-tax system, EBM, Motor vehicle ownership transfer, tax laws and related documents, tax audit, bookkeeping, tax refund, debt management, appeals,VAT refund Voluntary diclosure and Exchange of Information.`,
    fr: `ccédez aux services et références liés aux obligations des contribuables, notamment les décisions, les audits, les remboursements, les recours, la gestion des dettes, les certificats, les services relatifs aux véhicules automobiles et l'échange d'informations.`,
    rw:`Reba serivisi n'inyandiko zifasha ku nshingano z'abasora, zirimo ibisobanuro by'amategeko, ubugenzuzi, gusubizwa imisoro, ubujurire, gucunga imyenda, ibyemezo, serivisi z'ibinyabiziga no guhana amakuru.`,
  },
  lastUpdated: {
    en: 'This page was last updated on: 05/03/2026',
    fr: 'Cette page a été mise à jour le : 05/03/2026',
    rw: 'Iyi paji iherukaga kuvugururwa ku wa: 05/03/2026',
  },
} satisfies {
  lastUpdated: LocalizedText;
  slug: string;
  summary: LocalizedText;
  title: LocalizedText;
};

export const otherServiceSections: HandbookSection[] = [
  {
    id: 'paying-taxes-and-fees',
    title: {
      en: 'Paying taxes and fees ',
      fr: 'Inscription des entreprises',
      rw: 'Ubwungeza ibintu by’abashuri',
    },
    content: {
      en: [
       ` Taxpayers should submit tax declarations before paying. Declarations provide necessary information to calculate the correct amount of tax due.`,
           ` The process of submitting the relevant tax declarations is different for each tax type. However, after declaring, the methods of paying taxes are the same for all types of domestic taxes, customs duties and local government taxes and fees. There are four possible methods of paying all types of taxes and fees:`,
           `<ul>
             <li>Online using Internet Banking and E-Payment.</li>
            <li>On mobile phones or through agents using MTN Mobile Money and airtel money</li>
            <li>Through Mobicash agents.</li>
            <li>In person at a bank outlet</li>
            </ul>`,
               ` It is not possible to pay taxes in cash at RRA offices.  `,
               `For all methods of paying taxes, it is important to save any receipts confirming the payment.  `,
              `<strong>    a. Advantages of digital payment modes</strong>`,
                   ` The benefits of paying online, on mobile phones or through licensed agents are: `,
                   `<ul>
                <li>Pay taxes anytime, anywhere.</li>
                <li>Avoid travel costs of visiting a bank.</li>
                <li>Avoid queuing times at banks.</li>
                <li>Avoiding risks of carrying cash. </li>
                    </ul>`,
                 `<strong>  b. What is needed when paying taxes</strong>`,
                  ` There are two main details needed when paying taxes. `,
                  `<ul>
                   <li><strong>  RRA Reference Number  </strong> of the declaration that has been submitted. </li>
                 <li><strong>Amount of tax due:</strong>  The amount due may also include any penalties and fines referring to that declaration.</li>
                   </ul>`,
                   ` Both these details are in the ‘Acknowledgement Receipts’ generated after submitting all tax declarations. `,
                  `<strong>  c. Acknowledgement Receipts</strong>`,
                   ` After submitting a declaration, for all types of taxes and fees, there is an option to download and view the acknowledgement receipt.`,
                  ` Acknowledgement receipts confirm the details of the taxpayer, contain details of the taxes and fees that must be paid, and provide the RRA Reference Number for the account the tax must be paid into. This RRA Reference Number is also known as the ‘Doc ID’, or ‘Doc No’. `,
                   ` The RRA Reference Number is very important to ensure that the taxes are paid into the correct RRA tax account, and that the payment is attributed to the correct taxpayer. The RRA Reference Number and total tax due is highlighted in the examples for each broad tax type below.`,
                   `<strong>  Acknowledgement receipt domestic taxes </strong>`,
                  ` In the case of domestic taxes on the E-Tax system, acknowledgement receipts can be viewed by clicking on ‘View Acknowledgement Receipt’ immediately after submitting the declaration.  `,
                   `<div><img src="/images/Acknowledgement.png" alt="Acknowledgement" /></div>`,
                 ` Alternatively, from the E-Tax homepage, hover the mouse on ‘Tax Declaration’ and click on ‘Submitted Declarations’.`,
                  `  Choose the year of the tax period, and optionally the tax type, then click submit. Find the relevant submitted tax declaration, click on the Document Number, and the following options appear. Again, click on ‘View Acknowledgement Receipt’.`,
                 `<div><img src="/images/view2.png" alt="view2" /></div>`,
                `  An example acknowledgement receipt for domestic tax declarations is displayed below. The associated RRA Reference Number and total tax due are highlighted.`,
                `<div><img src="/images/rr.png" alt="rr" /></div>`,
             `<strong>  Acknowledgment for Customs Duties </strong>`,
                   ` In the case of customs duties, the acknowledgement receipt is more commonly referred to as the ‘Assessment Notice’. This can be accessed by Clearing Agents through the Rwanda electronic Single Window (ReSW) system. The Clearing Agent then provides the taxpayer with the assessment notice in order to pay the taxes and fees due. `,
                   `Different types of customs duties can be required to be paid to different accounts. Therefore, each assessment notice may have multiple RRA Reference Numbers with different amounts of tax due. The associated RRA Reference Numbers and amounts of tax due are highlighted in different colours in the example below.`,
                    `<div><img src="/images/Duties33.png" alt="assessment" /></div>`,
                `<strong>  Acknowledgement for receipt for Local Government Taxes and Fees </strong>`,
                     ` In the case of Local Government Taxes (LGT) and Fees on the LGT system, this can vary slightly for the type of tax or fee. Typically, acknowledgement receipts can be viewed by clicking ‘Get Acknowledgement’ immediately after submitting the declaration, as seen below. `,
                     `<div><img src="/images/submitted.png" alt="LGT" /></div>`,
                    ` The taxpayer can also enter their email address or phone number to receive the RRA Reference Number and tax due. An example acknowledgement receipt for LGT and fees declarations is displayed below. The associated RRA Reference Number and total tax due are highlighted.`,
                 `<div><img src="/images/reference.png" alt="reference" /></div>`,
              `<strong>d. Tax payment methods</strong>`,
                     ` After all tax declarations, taxpayers may pay the due taxes or penalties if any, using the following methods:`,
              `<strong>Internet banking systems</strong>`,
                     ` All commercial banks in Rwanda now offer internet banking services. However, the process of using these internet banking systems varies depending on the bank.`,
              `<strong> Domestic Taxes E-Payment system</strong>`,
                    `  After submitting the declaration it is possible to directly access the domestic taxes E-Payment system, by clicking ‘Epayment’.  `,
                     `This shows the following screen. Clicking on the ‘Select Bank to Pay’ drop-down menu lists the banks that are linked with the domestic taxes E-Payment system. `,
                                      `<div><img src="/images/accepted.png" alt="accepted" /></div>`,

                    ` Taxpayers may need to register for internet banking directly with their bank before paying taxes on the E-Payment system.`,
                    ` After the taxpayer has selected their bank from the drop-down menu and clicked ‘submit’, they will be directed to the online banking system of their bank. Follow the bank instructions to complete the payment. The exact steps may vary by bank.`,
               `<strong>MTN Mobile Money / Airtel Money</strong>`,        
                             ` A taxpayer needs to have a telecom Mobile Money registered SIM-card. They are not required to register with MTN/Airtel to pay taxes through an agent. There is a small transaction fee payable to telecoms depending on the amount of tax being paid.`,
                  `<strong> Bank</strong>`,
                             `Taxes can be paid at all registered commercial banks in Rwanda.`,
                             `On the Cash Deposit Slip, enter the following details:`,
                   `<strong>   Beneficiary:</strong>`,
                   `  <ul>
                         <li>Account Number – Write the RRA Reference Number from the Acknowledgement Receipt.</li>
                         <li> Of – Write ‘Rwanda Revenue Authority’.</li>
                              </u>`,
                       `<strong>Amount:</strong>`,
                           `<li>Write the ‘Total Tax Due’.</li>`,
                    `<strong>  Paid in by:</strong>`,
                         `<li> Name – Write the Taxpayer Name.</li>`,
                          `<li>Address – Write the address of the business or the PO Box number if applicable.</li>`,
                     `<strong>Comment:</strong>`,
                      `<li>   Write the tax type, e.g ‘VAT’.</li>`,
     ],
    },
  },
  {
   id:'how-to-register-a-business-and-get-a-TIN',
   title: {
      en: 'How to register a business and get a TIN',
      fr: 'Comment enregistrer une entreprise et obtenir un NIF',
      rw: "Uburyo bukora igihugu n'akongera TIN'",
    },
    content: {
      en: [
       `<strong>Businesses registration</strong>`,
              ` Business registration in Rwanda is carried out by the Rwanda Development Board (RDB) through its online portal, and the company code becomes your Taxpayer Identification Number. The online registration process facilitates access to aftercare and investment promotion services. `,
               `Any questions during the registration process can be answered by calling the RDB call centre toll-free on 1415.  `,
               ` RDB has developed the business registration system to make it easier for taxpayers to register their business. The RDB system is an online portal through which all businesses are registered.`,
               `For cooperatives, they are registered through the Rwanda Cooperatives Agency (RCA). RDB, RCA, and RRA systems are integrated to ensure a smooth registration process that provides TINs and a clear understanding of the taxpayer’s obligations. `,
               
                `<strong>     Benefits of business registration</strong>`,
                           ` As well as being a legal requirement, there are many advantages to registering as a business. These include:`,
                           `<ul>
                            <li>   Ensuring the business benefits from the protections provided by business laws, such as limited liability.</li>
                            <li>   Improving access to credit from financial institutions.</li>
                            <li>   Inspiring trust in customers with proof of being a registered business.</li>
                            </ul>`,
                `<strong> Limited liability</strong>`,
                          `Liability refers to the responsibility for any debts that are owed by the business. `,
                          `One of the advantages of registering a business as a company, rather than as an individual enterprise, is that the company is responsible for its debts. Shareholders and directors are generally not personally liable for the company’s debts, except where a court establishes that the debts resulted from mismanagement. `,
                `<strong>  Cost of business registration</strong>`,
                           `It is free to register a business in Rwanda. It is free to register online and at the RDB office. However, some private internet cafés/Irembo agents also offer assistance with business registration and can charge a fee for this service.`,
                             `<strong>  Needed documents for business registration</strong>`,
                           ` The requirements for registering vary depending on the category of business. These must be scanned and attached whilst completing the business registration application. The documents that are required for each business category are listed below:`,
                `<strong >    ‘Domestic’ company:</strong>`,
                `<ul>
                            <li>      Rwanda National ID or Passport (for all shareholders, directors, company secretaries, accountants)</li>
                             <li>    Notarised articles of association (if applicable)</li>
                             <li>     Notarised company resolution to open a subsidiary company (if a subsidiary)</li>
                             <li>     Notarised certificate of incorporation issued by the registration company in the country of incorporation (if a foreign subsidiary)</li>
                            </ul>`,
                  `<strong>Individual ‘Enterprise’:</strong>`,
                  `<ul>
                          <li>  Rwanda National ID or Passport</li>
                          </ul>`,
                  `<strong>  ‘Foreign’ company:</strong>`,
                 ` <ul>
                            <li>    Rwanda National ID or Passport (for all shareholders, directors, company secretaries, accountants residing in Rwanda)</li>
                            <li>  Notarised power of attorney to present the company in Rwanda  </li>
                            <li> Notarised articles of association</li>
                            <li>   Notarised certificate of incorporation issued by the registration institution in the country of incorporation</li>
                            <li>  Notarised company resolution to open a branch in RwandaTaxpayers receive a unique Taxpayer Identification Number (TIN) when registering their business with Rwanda Development Board (RDB) for all businesses, and Rwanda Cooperatives Agency (RCA) for cooperatives.</li>
                            </ul>`, 
                            `<strong> RRA registers taxpayers and provides TINs for:</strong>`,
                            `<ul>
                            <li>  Local Government Taxes (LGT) and fees</li>
                            <li>  Non-business registration, for example for:</li>
                            <ul>
                             <li>Motor vehicle ownership</li>
                             <li>Tax Clearance Certificates (TCCs)</li>
                             <li> Non-governmental organisations (NGOs), after approval from Rwanda Governance Board (RGB)</li>
                            <li>Government institutions and projects</li>
                            </ul>
                            <li>For all non-business registration purposes, visit any RRA office with a Rwanda National ID or a Passport.</li>
                            </ul>`,
                 `<strong>How to register for different tax types</strong>`,
                             `All businesses are automatically registered for Income Tax during business registration. This is either Personal Income Tax (PIT) for individual businesses or Corporate Income Tax (CIT) for companies.`,
                             `All businesses must also register for Trading License Tax. Businesses registered through the Rwanda Development Board (RDB) are automatically registered for Trading License Tax. However, micro-enterprises and small businesses are exempt from this tax for the first two years following their establishment.`,
                             ` The Trading License Tax certificate, issued after the declaration and payment of Trading License Tax, is required for all profit-oriented activities.`,
                             `<strong>Prompt questions for tax registrations</strong>`,
                 `<strong>VAT:</strong>  ‘General Info’ → ‘Request for Value Added Tax’ →  ‘Would you like to request for VAT Certificate?’ →  ‘Yes’ →  Enter expected turnover amount.`,
                 `<strong> PAYE:</strong>    ‘Employment Info’ →  ‘Does the company have employees?’ →  ‘Yes’ →  Enter required details.`,
                             `Registration for any additional tax types in the future, a taxpayer can do it online via the E-tax system. `,
                             `<strong> When to start declaring and paying taxes after registration<strong>`,
                             `Please refer to tax types for the exact tax period and deadline.`,
                  
            
      ],
    },
  },
  {
   id:'find-your-TIN-using-ID',
   title: {
      en: 'Find your TIN using ID',
      fr: 'Trouver votre NIF en utilisant l’ID',
      rw: "Shakisha TIN yawe ukoresheje ID",
    },
    content: {
      en: [
              `<strong> Find your TIN using ID <strong>`,
                          `If you do not remember your TIN, you can visit RRA website through this<a href="https://etax.rra.gov.rw/nidAssignedTIN/" target="_blank"> link</a> and click ‘Search for TIN using National ID’ as per the following screen:`,
                          `<div><img src="/images/etax.png" alt="etax" /></div>`,
                          `This leads to the following screen asking whether the taxpayer registered their TIN using a Rwandan National ID or a Passport. `,
                          `After clicking on the relevant choice, the National ID or Passport Number can be entered, and the associated TIN is displayed by clicking ‘Show TIN’. `,
                          `<div><img src="/images/etax2.png" alt="etax" /></div>`,
      ],
      },
  },
{
  id: 'e-tax-system',
    title: {
      en: 'E-tax-system',
      fr: 'Système fiscal électronique',
      rw:" Sisitemu yo gukoresha imisoro",
    },
    content: {
      en: [
         `Each of the domestic taxes can be declared using E-Tax. This is an online portal that makes it easier for taxpayers to declare domestic taxes. This can be done online. The process of declaring using E-Tax is similar for all domestic taxes.`,
           `Taxpayers are automatically registered for E-Tax when their business is registered.  `,
         `<strong>   E-Tax password</strong>`,
                 ` If a taxpayer does not know their E-Tax password, reset it by clicking on ‘Forgot Password’ or contact RRA offices.`,
      ],
      },
    },
    {
    id:'ebm',
    title: {
      en: 'EBM',
      fr: 'EBM',
      rw: "EBM",
    },
    content: {
      en: [
               ` The Electronic Invoicing System (EIS) initially commonly known as EBM (electronic billing machine) must be used to produce EIS/EBM invoices for every sales transaction, both to other businesses and final consumers. RRA staff train taxpayers on how to set up, program and use their EBMs.`,
               `Taxpayers who are required to issue EBM invoices can do so by adopting either:`,
                `<ul>
              <li>EBM2.1</li>
              <li>	A Virtual Sales Data Controller (VSDC)</li>
              </ul>`,
              `Click<a href="https://www.rra.gov.rw/en/ebm-electronic-billing-machine/default-title" target="_blank"> here</a> and learn how to use EBM`,
      ],
    },
  },
   {
    id: 'laws-ministerial-orders-and-rulings',
    title: {
      en: 'Laws, Ministerial Orders and Rulings',
      fr: 'Lois, arrêtés ministériels et décisions',
      rw: "Amategeko, amabwiriza ya Minisitiri n'ibyemezo",
    },
    content: {
      en: [
      `All laws, ministerial orders, Commissioner General (CG) rulings, public rulings and ruling cases governing tax administration are available on the <a href="https://www.rra.gov.rw/en/laws-policies-and-rulings">RRA website</a>`,
       `Advance tax rulings are issued by the Commissioner General, either upon request or on the Commissioner General’s own initiative. A taxpayer may request an official clarification on matters relating to existing laws, Ministerial Orders, or previous rulings by submitting a written request to the Commissioner General of RRA. The request should:`,
                    `<ul>
                      <li>      Identify the taxpayer’s name and TIN.</li>
                    <li>     Identify the relevant sections of laws, ministerial orders or previous rulings.</li>
                    <li>       State the reason(s) that a ruling is required.</li>
                    <Li>RRA considers the request and informs the taxpayer of its decision.</Li>
                    </ul>`,

      ],
    },
  },
   
  {
    id: 'taxpayer-obligation',
    title: {
      en: 'Taxpayer obligations',
      fr: 'Obligations des contribuables',
      rw: "Inshingano z’abasora",
    },
    content: {
      en: [
                `  The general obligations of all taxpayers include:`,
                `<ul>
                <li>Register for all applicable taxes  </li>
                  <li>  Keeping RRA informed of any changes in contact details or physical address. Any changes must be reported to RRA within ten (10) days.</li>
                  <li>  Keeping books of account</li>
                  <li> Submitting tax declarations and paying due taxes</li>
                  <li>    Cooperating fully with all RRA officers and correspondence.</li>
                  </ul>`,
                  `For additional obligations of taxpayers that are registered for specific tax types, see the relevant tax.`,
                  `<strong>Books of Account and bookkeeping </strong>`,
                 ` Books of account are very helpful for businesses to keep track of their cash-flow and profitability. The minimum information required by RRA is for taxpayers to record each sale transaction, with the date, client, nature of goods and amount recorded.`,
                  `A person who carries out taxable activities in Rwanda and has an annual turnover exceeding Frw 2,000,000 but not exceeding Frw 12,000,000, keeps only records of sales.`,
                  `Taxpayers with annual turnover between FRW 12,000,000 and FRW 20,000,000 must keep record of daily purchases, record of all financial transactions, tax liability, withheld tax, and a declaration of withheld tax in addition to record of sales.`,
                  `Taxpayers with annual turnover above FRW 20,000,000 must also keep a record of assets and liabilities, records of daily income and expenses, records of stock inventory at the end of the period and information related to controlled transactions.`,
                  `Taxpayers with annual turnover above FRW 20,000,000 must register for VAT; must also declare Real Regime Income Tax and fulfill other additional bookkeeping requirements. `,
                 `<strong> How long must taxpayers keep tax documents</strong>`,
                  `Taxpayers are required to keep all documents and invoices relating to all tax declarations and payments for 10 years.`,

      ],
    },
  },
  {
    id: 'audits',
    title: {
      en: 'Audits',
      fr: 'Audits',
      rw: 'Ubugenzuzi',
    },
    content: {
      en: [
                    `  An audit is one of the methods RRA uses to ensure that taxpayers are correctly declaring and paying their taxes. Audits involve RRA checking the relevant documents concerning a taxpayer’s tax obligations for any tax period(s) within the past five years.`,
                    ` If there is evidence of non-compliance, the taxpayer will be issued with an assessment notice. This contains details of the offence(s), and the unpaid tax due, as well as additional penalties or fines that must be paid.`,
                     ` The processes for audits are similar for domestic taxes, Local Government Taxes (LGT) and fees, and for Post-Clearance Audits (PCAs) regarding customs duties.`,
                   `<strong>   Different types of audits</strong>`,
                      `<strong>Types of Tax Audits:</strong>`,
                   `<strong>1. Comprehensive Audit</strong>`,
                   `A comprehensive audit is a detailed examination of a taxpayer’s tax affairs, covering the relevant taxes and tax periods to determine whether the taxpayer has correctly declared and paid their taxes. These are usually conducted by RRA staff visiting the taxpayer’s premises and reviewing relevant documents.`,
                   `<strong>2. Issue-Oriented Audit</strong>`,
                   `An issue-oriented audit focuses on a specific tax issue, transaction, or area of a taxpayer’s tax affairs that requires examination.`,
                   `<strong>3. Desk Audit</strong>`,
                   `A desk audit is an examination of a taxpayer’s tax declarations and supporting information conducted at RRA offices, without conducting an on-site audit at the taxpayer’s premises.`,
                   `<strong>4. Transfer Pricing Audit</strong>`,
                     ` A transfer pricing audit examines transactions between related parties to determine whether they comply with the arm’s length principle.`,
                     `<strong>5. Refund Audit</strong>`,
                     `A refund audit is conducted to determine whether the tax claimed for a refund was paid and whether the taxpayer is entitled to the refund.`,
                       `<strong> When are taxpayers informed about audits? </strong>`,
                     ` In the case of desk audits, taxpayers are not informed about the audit. However, they will always be invited to offer explanations before being issued with assessment notices.`,
                      `In the case of issue-oriented audits, taxpayers will be notified at least three working days before the audit is conducted. The postponement of such an issue-oriented audit cannot exceed seven (7) working days.`,
                      `In the case of comprehensive audits, taxpayers will be notified at least seven working days beforehand. If the taxpayer is not ready, they may write to RRA requesting an extension that cannot exceed  a maximum of thirty days.`,
                      `Taxpayers will be informed of what is required of them, the documents required by RRA, their rights, the anticipated timeframe, and the process of the audit during the notification of the audit or the initial meeting.`,
                      `Any unpaid taxes or additional penalties or fines must be paid within seven days of receipt of the assessment notice.`,
                      `<strong> Refunds/Tax credits</strong>`,
                    `<strong> What are the different types of refunds/tax credits?</strong>`,
                   ` There are situations where it is possible for taxpayers to have overpaid the amount of taxes due, and require refunds/tax credits. These situations occur most frequently for:`,
                   `<ul>
                    <li> VAT : where the VAT paid on inputs exceeds the output VAT, particularly in the case of zero-rated products and exports.</li>
                    <li> Income Tax : where the Instalment Quarterly Prepayments paid by the taxpayer and the Withholding Taxes withheld and paid on behalf of the taxpayer exceed the Income Tax due.</li>
                    <li> Audits : where the result of an audit finds that the taxpayer has over declared and over paid.</li>
                    <li> Appeals : where the taxpayer pays the taxes due, and is subsequently successful in their appeal.</li>
                    <li> Any accidental overpayment. </li>
                    <li>There is also a special allowance of VAT Refunds for Privileged Persons. </li>
                   </ul>`,
                   `<strong> What is the process for taxpayers to receive refunds?</strong>`,
                   `In the case of VAT refunds, the refund process requires no initial action from the taxpayer. For higher value refunds, the claims are refunded to the taxpayer’s bank account. For lower value refunds, the claims may be deducted against future payments.  `,
                   `In the case of refunds/tax credits due to successful appeals, the refund/tax credits process requires no additional action from the taxpayer.`,
                  ` For all tax credits, the taxpayer must write a letter addressed to the tax administration.`,
                    `This letter should:`,
                    `<ul>
                        <li>Identify the taxpayer’s name and TIN.</li>
                        <li>Identify the tax period and tax type(s) concerned.</li>
                        <li>State the reason(s) for the refund request.</li>
                        <li>State the amount of refund claimed.</li>
                        <li>Be signed by the taxpayer or legal representative.</li>
                    </ul>`,
                     `RRA will provide the taxpayer with a Refund/tax credit Claim Notification reply, informing them whether their refund/tax credit claim has been accepted, adjusted or rejected and the reason for this decision. Tax credit is used to pay current or future liability.`,

      ],
    },
  },
  {
    id: 'appeals',
    title: {
      en: 'Appeals',
      fr: 'Recours',
      rw: 'Ubujurire',
    },
    content: {
      en: [
                   `<strong>         When can taxpayers appeal?</strong>`,
                   `A Taxpayer may appeal to the Commissioner General against decisions within 30 days following the conclusion of audits and/or receiving any assessment notices of taxes or notification of administrative penalties.  `,
                   `However, disputes related to a notice of assessment generated by the electronic tax system based on declaration made by a taxpayer may be administratively resolved without recourse to appeal procedure. `,
                `<strong> Tax settlement while an appeal is ongoing </strong>`,
                   `Taxpayers are still required to pay any taxes or penalties within the original deadlines. Failure to do so will result in penalties and interest applying as normal.`,
                   `If the appeals are successful, taxpayers will receive refunds or credit notes. However, when the taxpayer has paid the undisputed portion of the tax, the Commissioner General suspends the collection of tax that is subject of appeal.`,
                 `<strong>Appeal process and timeframe  </strong>`,
                   ` In order to appeal, taxpayers must write a letter addressed to the Commissioner General within 30 days of receiving notice of the decision they wish to appeal. This letter should:`,
                   `<ul>
                    <li> Identify the taxpayer’s name and TIN.</li>
                    <li> Identify the tax period and tax type(s) concerned.</li>
                    <li> State the decision that is being appealed.</li>
                    <li> State the reason(s) for the appeal.</li>
                    <li> Contain all supporting documents, proofs and legal arguments against the assessment.</li>
                    <li>  Be signed by the taxpayer or legal representative.</li>
                    </ul>`,
                    `RRA is required to respond to the appeal of the taxpayer within 30 days. During this period, RRA will then either accept the appeal, invite the taxpayer to come to RRA offices to further explain the reasons for their appeal or may extend an addition of 30 days and inform the taxpayer. `,
                    `If the taxpayer is not satisfied with the result of the appeal, she/he may apply to the Commissioner General to reach an ‘amicable agreement’ or file the case to the competent court within 30 days.`,
                `<strong> The cost of appeal</strong>`,
                    `There is no cost of appealing to RRA. However, there may be fees incurred when appealing to the Courts.`,
                  `<strong>Documents used to support an appeal</strong>`,
                    `The types of supporting documents may vary depending upon the circumstances of the appeal, but typically include: invoices, proof of payment, books of account, financial statements and similar.`,
                    `It is important to note any documents used to support appeals following the conclusion of audits must have also been provided at the time of the audit.`,
                `<strong>    Can appeals make assessments worse for the taxpayer?</strong>`,
                    `There is no penalty or fine for making unsuccessful appeals. However, appeals could potentially lead to further assessment of the case and the uncovering of new information leading to additional penalties or fines.`,

      ],
    },
  },
  {
    id: 'debt-management',
    title: {
      en: 'Debt Management',
      fr: 'Gestion des dettes',
      rw: "Gucunga imyenda y'imisoro",
    },
    content: {
      en: [
                   `<strong>  What is a tax debt?</strong>`,
                        `A tax debt is the amount of money a taxpayer (individual or business) owes to a tax authority due to:`,
                        `<ul>
                        <li>     Unpaid taxes from previous periods</li>
                        <li>      Underreported income or incorrect tax filings</li>
                        <li>      Penalties and interest for late payments or non-compliance.</li>
                        </ul>`,
                       `<strong> When does a tax become a debt?</strong>`,
                       ` Tax debt arises when the tax due is not paid in full by the deadline upon reception of notice of assessment automatically generated by the system or after audit. It remains a liability until it is settled through payment, offset, or other arrangements like installment plans or waivers.`,
                       `<strong>What is the procedure for paying tax arrears in instalments?</strong>`,
                        `Taxpayers who are unable to pay tax arrears or assessment notices at once may apply to pay in instalments.`,
                        `The payment plan must show an intention to pay the full amount within a maximum period of 12 months. However, the Commissioner General may extend this period by another period not exceeding 24 months if the taxpayer has justifiable reasons.`,
                        `Taxpayers must submit an application letter to the Commissioner General of RRA, indicating:`,
                        `<ul>
                        <li>     Type of tax</li>
                        <li>      Tax amount</li>
                        <li>       Instalments plan requested</li>
                        <li>     Tax period  </li>
                        <li>      Reasons of the taxpayer for not being able to pay the whole tax due at once.</li>
                        </ul>`,
                       `If the instalment payment plan is approved, the taxpayer and RRA will sign an official agreement detailing the instalment payment plan. Any failure to comply with the payment plan results in the immediate enforcement of the total amount due, and may result in the seizure of the guarantee.`,
                      `<strong>  Procedure for waivers of due taxes </strong>`,
                        `In considerable financial difficulties, taxpayers may request for taxes or penalties to be waived or dropped.`,
                        `Although these requests are made to RRA, the decision is the responsibility of the Ministry of Finance and Economic Planning (MINECOFIN). However, waiving the principal tax is done by the Cabinet upon request of MINECOFIN.`,
                       ` In order to request a waiver, taxpayers must write a letter addressed to the Commissioner General of RRA. This letter should:`,    
                        `<ul>
                        <li>      Identify the taxpayer’s name and TIN.</li>
                        <li>       Identify the tax period and tax type(s) concerned.</li>
                        <li>       State the amount of tax due.</li>
                        <li>       State the reason(s) for the waiver request.</li>
                        <li>       Contain any supporting evidence as required.</li>
                        <li>       Be signed by the taxpayer or legal representative.</li>
                        </ul>`,
                        `RRA will acknowledge receipt of the letter, but the timeline, result and communication of the decision is the responsibility of MINECOFIN.`,
                       `<strong> Procedure for Enforcing Tax Arrears </strong>`,
                        `There are many enforcement actions legally available to RRA for the collection of unpaid tax arrears. The typical process is in three steps. `,
                        `Firstly, the taxpayer receives a warning letter from RRA, requesting they visit RRA offices to discuss the arrears situation and repayment options.`,
                        `If there is no response within fifteen days, RRA may begin ‘garnishment’. This means that RRA may work with third parties, such as banks, to freeze the taxpayers’ accounts.`,
                        `Finally, RRA may begin search and seizure of movable and immovable assets. This can be sold through public auction. The public auction must be announced on the radio, television or newspaper operating in Rwanda at least 5 days before the auction is conducted. `,

      ],
    },
  },
  {
    id: 'certificates',
    title: {
      en: 'Certificates issued by RRA',
      fr: 'Certificats délivrés par la RRA',
      rw: "Impamyabumenyi zisohowe na RRA",
    },
    content: {
      en: [
                        `<strong>  There are six main types of certificates available from RRA. These are:</strong>`,
                      `There are six main types of certificates available from RRA. These are:`,
                      `<ul>
                      <li>    	Value Added Tax (VAT) certificate</li>
                      <li>      Tax Clearance Certificates (TCCs)</li>
                      <li>       Compliance Certificate (Quitus Fiscal)</li>
                      <li>       Foreign Tax Credit certificate</li>
                      <li>       Trading License Tax certificate</li>
                      <li>    Electronic Billing Machine (EBM) Certificate</li>
                      </ul>`,
                     `<strong>i) Value Added Tax (VAT) certificates</strong>`,
                     ` VAT certificates certify that the taxpayer is registered for VAT. VAT certificates are available free of charge. They can be obtained through Rwanda Development Board (RDB) system during business registration and E-Tax system. `,
                      `<strong>ii) EBM Certificate</strong>`,
                      `It is a document certifying that a taxpayer adopted and uses an RRA certified electronic invoicing system, commonly known as EBM.`,
                      `EBM Certificate is obtained by writing to the Assistant Commissioner in charge of Tax Control and Operational Support Division. The letter should indicate:`,
                      `<ul>
                      <li>      Taxpayer name</li>
                      <li>       Taxpayer Identification Number (TIN)</li>
                      <li>       Reason of requesting</li>
                      </ul>`,
                      `The certificate confirms that you have adopted the EBM system. It can also be issued to a taxpayer who needs to prove that the device they were using for EBM has been lost or stolen. `,
                     `<strong> iii) Compliance Certificate (Quitus Fiscal)</strong>`,
                      `Compliance Certificate (Quitus Fiscal) is a privileged status available, upon request, to taxpayers who have a good compliance record with RRA. Compliance Certificate (Quitus Fiscal) is proof of this status. `,
                      `There are different types of Quitus Fiscal, for withholding tax on public tenders of 3% (WHT 3%) and for withholding tax on imports of 5% and public tenders of 3% (WHT 5% & 3%). `,
                      `Taxpayers with Compliance Certificate (Quitus Fiscal) are not required to pay WHT 5%, or have WHT 3% withheld and paid on their behalf, depending upon the type of Compliance Certificate (Quitus Fiscal). This does not reduce the overall tax payable by the taxpayer, as any income from imports or public tenders are required to be declared in the annual Income Tax (PIT or CIT) declarations).  `,
                      `However, Compliance Certificate (Quitus Fiscal) benefit their cash flow as the taxes do not have to be paid up front.`,
                      `The cost of applying for a Compliance Certificate (Quitus Fiscal) is FRW 10,000. `,
                      `There is a distinction between Compliance Certificate (Quitus Fiscal) and Tax Clearance Certificate, as described below.`,
                      `<strong>iv) Tax Clearance Certificates (TCCs)?</strong>`,
                      `Tax Clearance Certificates (TCCs) are available, upon online request through E-Tax, to prove that taxpayers have no unpaid arrears with RRA. This may be needed in order to bid for public tenders, apply for bank loans or a range of other reasons.`,
                      `The cost of applying for TCCs is FRW 5,000.`,
                    `<strong>  v) The Foreign Tax Credit Certificate:</strong>`,
                    `This certificate is available for taxpayers to prove that they have paid taxes in Rwanda. The Foreign Tax Credit certificate must be requested from RRA offices, and is processed on a case-by-case basis.`,
                    `<strong>vi) Trading License Tax certificate</strong>`,
                    `The Trading Licence Certificate is an official document issued by RRA to confirm that a taxpayer has fulfilled their Trading Licence Tax obligations for the relevant tax period. These obligations include tax registration and payment.`,
      ],
    },
  },
  {
    id: 'voluntary-disclosure-scheme',
    title: {
      en: 'Voluntary Disclosure Scheme (VDS)',
      fr: 'Régime de divulgation volontaire',
      rw: 'Uburyo bwo kwiyandikisha no kumenyekanisha ku bushake',
    },
    content: {
      en: [
                    `<strong>Voluntary Disclosure Scheme (VDS)</strong>`,
                    `VDS is an opportunity provided by the Law to non-compliant persons to declare and pay tax not paid in due time, with reduced sanctions. VDS facilitates the following:`,
                    `<ul>
                     <li> Automatic waiver of penalties and interests for late payment</li>
                       <li>  Principal tax disclosed is paid in 30 days from the date of approval</li>
                    <li>   A certificate for Voluntary Disclosure</li>
                      </ul>`,
                       `<strong> The basis of VDS</strong>`,
                        `Article 94 of Law No. 020/2023 of 31/03/2023 on Tax Procedures provides that interest and penalties do not apply to taxpayers who voluntarily disclose.`,
                        `To implement Article 94, Ministerial Order No. 001/24/03/TC of 08/03/2024 set out the procedures and conditions for accessing voluntary disclosure incentives.`,
                       `<strong> Who is eligible</strong>`,
                       `<ul>
                        <li>   A registered taxpayer with outstanding tax liabilities before being notified of an imminent audit.</li>
                        <li>   A taxpayer not registered with the Tax Administration who voluntarily discloses and pays the due tax.</li>
                        <li>       A taxpayer with tax period beyond five years of being audited.</li>
                        <li>        Any other status as may be communicated by the Minister.</li>
                        </ul>`,
                        `<stong> Period for voluntary disclosure</stong>`,
                        `	A taxpayer, whether registered or unregistered with the Tax Administration, retains the right to make a voluntary disclosure at any time, following the prescription of the audit powers.`,
                            `	A taxpayer who has not been notified of an impending audit makes a voluntary disclosure within a period announced by the Minister in charge of taxes`,
                       `<strong> Where to apply </strong>`,
                       `A taxpayer who wishes to declare and pay a tax not paid in due time applies to the Commissioner General online via RRA website <a href="http://www.rra.gov.rw"> RRA website</a>`,
                        
      ] 
    },
  },
  
  {
    id:`vat-reward`,
    title: {
      en: 'VAT Reward',
      fr: 'Récompense TVA',
      rw: 'Igice cya VAT',
    },
    content: {
      en: [
                      `This scheme was established under the Value Added Tax (VAT), which provides that a final consumer who presents an electronic invoice to the tax administration is eligible for a reward based on the VAT paid on that invoice.`,
                      `<strong>Final consumer</strong>`,
                      `A final consumer means a person who buys a good or service without the intention to sell or to use it for business.`,
                      ` This scheme was established to address the following concerns at the level of final consumer:`,
                      `<ul>
                        <li>      Non-compliance with the issuance of EBM invoice </li>
                        <li>       Issuance of invoice with incorrect price value (under-pricing)</li>
                        <li>       Low culture of invoice demand amongst consumers</li>
                        <li>       Lack of incentives to final consumers</li>
                        <li>       Limited information of consumer contribution</li>
                        </ul>`,
                        `<strong>Eligibility criteria</strong>`,
                       ` Individuals who fulfil the following:`,
                       `<ul>
                        <li>       Being registered in the VAT reward system.</li>
                        <li>Having received an EBM invoice from a VAT registered taxpayer indicating their mobile telephone number.</li>
                        <li>The related VAT must have been fully declared and paid to the tax administration.</li>
                        </ul>`,
                        `A final consumer who makes a payment and requests an invoice but does not receive one must declare this in the system as prescribed by the tax administration.`,
                        `<strong>How to register</strong>`,
                        `Dial *800#, select your preferred language, then follow these steps:`,
                        `<ul>
                       <p> 1. 	Choose option 4 – EBM Services</p>
                        <p>2. 	Select option 1 – VAT Reward Services</p>
                       <p> 3. 	Choose option 1 – VAT Reward Registration</p>
                        <p>4. 	Enter the requested information: your National ID number and the mobile phone number where the reward should be sent.
                        </ul>`,
                        `<strong>Rate of VAT Reward</strong>`,
                       ` A final consumer is rewarded 10% of the VAT amount as shown on the EBM invoice issued.`,
                       `<strong> When is the VAT Reward disbursed</strong>`,
                       ` The VAT reward is disbursed to the last consumers on a quarterly basis.`,
      ],
    },
  },
   {
    id: 'communicate',
    title: {
      en: 'Communicate to RRA',
      fr: 'Communiquer avec le RRA',
      rw: 'Ganira na RRA',
    },
    content: {
      en: [
                  
                        `<strong>i) E-Correspondence system</strong>`,
                        `Official communication with RRA is done via the E-Correspondence System. To send a letter to RRA whether you have a TIN or not, visit RRA website then click on “CLICK HERE TO SEND YOUR LETTER TO RRA” as per below screenshot:`,
                           `<div><img src="/images/letter.png" alt="businesss" /></div>`,
                        `Then follow all steps by filling all requested information. The letter to be sent should be signed, stamped, and saved as PDF.`,
                          `<strong>     ii) Online Requests via E-tax</strong>`,
                                `Taxpayers can access various services through the online requests menu in the e-tax system. These include:`,
                                `<ul>
                                <li>CIT/PIT requests: Services related to Income tax Filling and Payment.</li>
                                <li>VAT/PAYE filling frequency change: Request to change the filing frequency from quarterly to monthly for VAT or PAYE.</li>
                               <li> Requests for revision downwards: Submit a request to reduce previously declared tax.</li>
                               <li> Document generation: Allows taxpayers to generate a document number when one is missing for a given declaration period.</li>
                               <li> Business closure: Submit a request to close a business entirely or close a specific tax type.</li>
                               <li> 	Instalment Payment Request: For taxpayers with tax arrears, this service allows them to request payment in instalments.</li>
                               </ul>`,
                               `<strong> iii) Online requests via MyRRA</strong>`,
                                `Taxpayers who need to request for EBM are required to login to the MyRRA system and submit their applications by clicking on “Service request button”.`,
                                `Once the application receives a feedback (approval or any other notification), a taxpayer receives a notification on their phone number via sms or email.`,
                                `<strong>  iv) Social media</strong>`,
                               `RRA uses several social media channels to handle taxpayers enquiries and service challenges:`,
                               `<ul>
                               <li> WhatsApp +250 739 008 010</li>                             
                              <li>  YouTube:<a href="https://www.youtube.com/@rwandarevenueauthority6148">  Rwanda Revenue Authority</a> </li>
                              <li>  X (Twitter):<a href="https://x.com/rrainfo"> @rrainfo</a></li>
                              <li>  Instagram:<a href="https://www.instagram.com/rwandarevenue/?fbclid=IwY2xjawQKSAJleHRuA2FlbQIxMQBicmlkETI0dkwwQlk5MURnRVRNM1Bqc3J0YwZhcHBfaWQBMAABHlbV9wpE_PBjQSNTHfJowZa6BAO_cnA_zp-uiURLa0e022xHGc3N-vNoEl7P_aem_Ib3OIieXuttBZWYxjAtChQ"> @rwandarevenue</a></li>
                             <li>   TikTok:<a href="https://www.tiktok.com/@rrataxtoks"> @rrataxtoks</a></li>
                             <li>   Facebook:<a href="https://web.facebook.com/RwandaRevenueAuthority/?_rdc=1&_rdr"> Rwanda Revenue Authority</a></li>
                             <li>   LinkedIn:<a href="https://www.linkedin.com/company/rwanda-revenue-authority/posts/?feedView=all">Rwanda Revenue Authority</a></li>
                             <li>   Flickr:<a href="https://www.flickr.com/photos/197597413@N06/albums/"> Rwanda Revenue Authority</a></li>
                             </ul>`,
                          `<strong>      v) Call Center</strong>`,
                               `RRA Call Center serves as a central hub for taxpayer support, designed to simplify tax compliance and provide immediate technical assistance.`,
                               ` The center is accessible via the toll-free short code 3004 or +250 788 185 500.`,
                              `<strong>  vi) Post</strong>`,
                                `Rwanda Revenue Authority`,
                                `Silverback Mall, Kicukiro - Sonatube, Kigali, Rwanda`,
                               ` P. O. Box 3987`,

      ],
    },
  },
  {
    id: 'motor-vehicle-services',
    title: {
      en: 'Motor Vehicle Services',
      fr: 'Services relatifs aux véhicules automobiles',
      rw: "Serivisi z'ibinyabiziga",
    },
    content: {
      en: [
     ` <strong>When to transfer motor vehicles  </strong>`,
             ` Transfer of motor vehicles is required when the ownership of the vehicle changes.  `,
             `It can happen due to the following reasons:`,
             ` Normal sale, donation, inheritance (Succession), public/private auction and court orders.`,
       `<strong> The cost of motor vehicle transfer</strong>`,
             ` The Transfer Fee is FRW 30,000 for motorcycles and FRW 60,000 for all other motor vehicles.`,
     `<strong> Motor vehicle-related services accessible online</strong>`,
             ` To access online Motor vehicle services, log into E-Tax, click on Motor vehicle menu, choose any of the following services as displayed by the system:`,
             `<ul>
               <li>Motor vehicle (MV) Declaration</li>
                <li>     Motor vehicle (MV) Acknowledgment Receipt</li>
                <li>        New Inactivity Request</li>
                 <li>       Duplicate Request</li>
                  <li>    View Duplicate requests</li>
                  <li>    Owner Ship Transfer</li>
                 <li>       View Owner Ship Transfer Requests</li>
                  <li>    Ownership Certificate Request</li>
                   <li>     View Ownership Certificate Requests</li>
                   </ul>`,
      ],
    },
  },
   {
    id: 'my-rra',
    title: {
      en: 'MyRRA',
      fr: 'MonRRA',
      rw: 'MyRRA',
    },
    content: {
      en: [
   ` The MyRRA system is a unified gateway that allows taxpayers to access a range of tax services provided by the Rwanda Revenue Authority.`,
  
      ],
    },
  },
   {
    id: 'exchange-of-information',
    title: {
      en: 'Exchange of Information',
      fr: "Échange d'informations",
      rw: 'Guhana amakuru',
    },
    content: {
      en: [
                 ` In 2017, Rwanda joined the international crusade against tax evasion and fraud by becoming a member of Global Forum on Transparency and Exchange of Information for Tax purposes and acceded to the convention on Mutual Administrative Assistance in Tax Matters as amended by the 2010 Protocol on 11 August 2021.`,
                   `<strong> Exchange of Information on Request (EOIR)</strong>`,
                        `Rwanda implemented the Exchange of Information on Request (EOIR) standard of the Global Forum that allows tax authorities to request specific financial and legal information from other countries to support audits and investigations and ensure compliance with tax laws.`,
                        `<strong>   Requirements for the EOIR partner countries</strong>`,
                       ` Country partner of EOIR is required to provide partner jurisdictions with access to:`,
                       `<ul>
                        <li>Bank account information</li>
                        <li>     Legal and beneficial ownership records</li>
                        <li>   Accounting and financial documentation.</li>
                        </ul>`,
                       ` Partner jurisdictions of Rwanda are also required to avail the above-mentioned information for Rwanda to access them.`,
                     `<strong>  What does this mean for taxpayers and entities?</strong>`,
                       ` All individuals, businesses, and legal entities must maintain complete and accurate financial and ownership records, including the identity of beneficial owners. These records may be shared with other partner jurisdictions upon request, so as they can share the same information with Rwanda upon request.`,
                     `<strong>EOIR Non-compliance consequences to taxpayers</strong>`,
                       `Failure to provide required information or intentional non-disclosure may result in fines, legal action, or criminal prosecution, in accordance with the Tax Procedure Law. `,
               `<strong> Automatic Exchange of Information (AEOI)</strong>`,
                      ` It is a country commitment to implementing the Automatic Exchange of Information (AEOI) standard under the OECD’s Common Reporting Standard (CRS). This allows for the annual automatic exchange of financial account information between jurisdictions.`,
                       `All financial institutions in Rwanda must report information on financial accounts held by non-residents through the AEOI portal, not later than 30 April each year. `,
                `<strong>Consequences of AEOI non-compliance by financial institutions</strong>`,
                       ` The Tax Administration is vested with powers to impose administrative sanctions for the faults provided for under law n° 021/2023 of 31/03/2023 governing the automatic exchange of information for tax purposes.`,
                 `<Strong>  Security of shared information </strong>`,
                       `The Government of Rwanda is committed to high standards of data security and confidentiality. Information collected locally or from foreign jurisdictions is strictly protected and used solely for tax purposes, in line with national laws and international agreements.`,
              

      ],
    },
  },
];

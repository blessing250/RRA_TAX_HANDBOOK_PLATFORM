import type { HandbookSection, LocalizedText } from "@/lib/types/handbook"

export const userGuidesPage = {
  slug: "user-guides-and-examples",
  title: {
    en: "User guides and examples",
    fr: "Guides d'utilisation et exemples",
    rw: "Imfashanyigisho n'ingero",
  },
  summary: {
    en: "Find user guides on filing different tax types to help your understanding on various tax types and other services provided by RRA. ",
    fr: "Trouvez des guides d'utilisation sur la déclaration de différents types d'impôts pour vous aider à comprendre les différents types d'impôts et autres services fournis par l'RRA.",
    rw: "Shakisha imfashanyigisho ku kumenyekanisha imisoro itandukanye kugirango wumve neza imisoro itandukanye n'ibindi bikorwa bitangwa na RRA.",
  },
  lastUpdated: {
    en: "This page was last updated on: 05/03/2026",
    fr: "Cette page a été mise à jour le : 05/03/2026",
    rw: "Iyi paji iherukaga kuvugururwa ku wa: 05/03/2026",
  },
} satisfies {
  lastUpdated: LocalizedText
  slug: string
  summary: LocalizedText
  title: LocalizedText
}

export const userGuideSections: HandbookSection[] = [
  {
    id: "user-guide",
    title: {
      en: "User Guide on IQP Declaration Using E-Tax",
      fr: "Guide de l'utilisateur sur la déclaration IQP utilisant E-Tax",
      rw: "Imfashanyigisho ku kumenyekanisha IQP ukoresheje E-Tax",
    },
    content: {
      en: [
        `The declaration process for IQP using E-Tax is similar to other domestic taxes. The process is the same whether declaring the tax type is PIT or CIT and for each of the regimes.`,
        `Firstly, if the taxpayer has had any tax withheld and paid on their behalf during the tax period, they must download the IQP Annexures from the E-Tax website, see page 96 for more detail on downloading annexures.`,
       `The taxpayer must choose the relevant PIT or CIT annexure, but the details required are the same.`,
       `If the taxpayer has not had any tax withheld and paid on their behalf during the tax period, they can continue straight to the IQP declaration form below.`,
       `<strong>i) Annexures</strong>`,
       `The IQP annexure has two tabs. Only the tabs that are applicable in that tax period need to be completed, validated and saved. Declaring IQP using E-Tax`,
       `<strong>1)	5% Withholding Tab</strong>`,
       `This tab is applicable to any taxpayer who has paid withholding tax on imports of 5% (WHT 5%) during the tax period. This does not include any other types of withholding tax, which must be declared in the ‘Withholding’ tab.`,
       `<strong>2)	Withholding Tab</strong>`,
       `This tab is applicable to any taxpayers who have had tax withheld and paid on their behalf during the tax period.  This includes WHT 15%, WHT 3%, Gaming Tax and Mining Royalty Tax. This does not include WHT 5% on imports that is included in the ‘Withholding 5%’ tab.`,
        `<strong> ii)  IQP Declaration Form</strong>`,
         `After all applicable IQP annexures (if any) have been completed, validated and saved in the folder C:/RRA in the user’s local machine, the taxpayer can return to E-Tax to complete the IQP declaration, see page 102 for more detail on selecting the relevant declaration. The taxpayer must choose the relevant PIT or CIT declaration, but the details required are the same.`,
         `The IQP declaration form requires data on:`,
         `<ul>
         <li>     Income Tax Payable – Enter the ‘Income Tax Payable’ declared in the previous annual Income Tax declaration.</li>
          <li>  Total Withholding on Payments (3%) – Enter the amount of WHT 3% that has been withheld on behalf of the taxpayer.</li>
          <li>  Total Withholding on Imports (5%) – Enter the amount of WHT 5% that has been withheld on behalf of the taxpayer. This should equal the total combined values in the ‘Withholding 5%’ annexure.</li>
           <li> Total Withholding on other Payments (15% and/or 10%) – Enter the amount of all other withholdings that have been withheld on behalf of the taxpayer. This includes WHT 15%, Gaming Tax and Mining Royalty Tax. This does not include WHT 5% or WHT 3%.</li>
         </ul>`,
         `Once all relevant white boxes have been entered, click ‘save’ to calculate the grey boxes automatically.`,
         `<blockquote>
         <strong>    Example </strong>
                <p> An example IQP declaration is entered below. The IQP due for this taxpayer in this tax period is FRW 26,550.</p>
               </blockquote>`,
               `After saving the IQP regime declaration form, if the taxpayer has not had any tax withheld and paid on their behalf during the tax period, click ‘Submit without Annexures’ to submit the declaration.`,
                `If the taxpayer has had any tax withheld and paid on their behalf during the tax period, upload the IQP annexures and then compare with the declaration form.`,
                `<blockquote>
                <strong>    Example </strong>
                       <p> Continuing the example of the IQP declaration above, the taxpayer has had tax withheld and paid on their behalf during the tax period, and the comparison between this IQP declaration and the uploaded annexures is shown below. As all the comparison values are equal, the declaration can be certified and submitted.</p>
                      </blockquote>`,
                      `Once all the annexures and declaration values are equal, correct and certified click to ‘Submit’ the declaration. After successfully submitting, this screen will load.`,
                      `Click to ‘View Acknowledgement Receipt’ to view the RRA reference number and the total tax due that are required for payment. Remember that payment must also be made before the deadline to avoid penalties and fines.`,
                      `<strong>b. 	IQP declaration using M- Declaration</strong>`,
                      `M-Declaration is a mobile phone-based system designed to allow taxpayers accessing certain tax services including income tax declaration, motor vehicle income tax declaration, business income tax declaration, local government tax and fees declaration and some EBM services.`,
                      `The process for declaring income tax using M-Declaration is slightly different when declaring Flat Tax or Lump Sum Income Tax compared to Motor Vehicle Income Tax.`,
                      `<strong>i) Declaring Flat Tax, Lump Sum and IQP Income Tax using M-Declaration</strong>`,
                      `If Income Tax is the taxpayer’s only registered domestic tax type, and if the taxpayer has a Rwandan ID in the case of PIT, the taxpayer may declare Flat Tax or Lump Sum using M-Declaration. If not, Flat Tax and Lump Sum Income Tax can always be declared using E-Tax.`,
                      `<strong>a)    M-Declaration Process</strong>`,
                      `The first time a taxpayer uses M-Declaration from that specific mobile phone, the taxpayer must first register.`,
                        `The M-Declaration system for both registering and declaring is accessed by dialing *800#. The M-Declaration system has a series of screens, with number options, that are navigated by entering and sending the relevant number.`,
                        `The first screen requests the taxpayer to select a language, either English or Kinyarwanda. The next screen requests to select which M-Declaration service is required. To declare Flat Tax, Lump Sum and IQP, select ‘2. Other Business Activities’.`,
                       ` The next screen shows the ‘Welcome to Domestic Taxes’ menu. This menu offers three options:`,
                        `<ul>
                        <li> Registration</li>
                        <li> Declaration</li>
                        <li> Change Mobile Number</li>
                        </ul>`,
                        `<strong>b)    Registering for M-Declaration</strong>`,
                        `From the ‘Welcome to Domestic Taxes’ menu, select ‘1. Registration’ to begin the registration process.`,
                         `The details required for registration are:`,
                         `<ul>
                         <li> Taxpayer Identification Number (TIN)</li>
                         <li> Rwanda National ID number</li>
                         </ul>`,
                         `For PIT registered taxpayers, their Rwanda National ID number is required. It is not currently possible to use passports to declare PIT using M-Declaration; E-Tax must be used instead.`,
                         `For CIT registered taxpayers (of any nationality), the Rwanda National ID number can be entered as ‘9999999999999999’ (sixteen ‘9’s).`,
                         `Submit the required details in the relevant screens to register for M-Declaration of Flat Tax, Lump Sum and IQP Income Tax. `,
                         `<strong>c) 	M-Declaration of Income Tax</strong>`,
                         ` From the ‘Welcome to Domestic Taxes’ menu, select ‘2. Declaration’ to begin the declaration process.`,
                            `The taxpayer must have already registered the TIN with the mobile phone that they are declaring from. In addition, they must select:`,
                            `<ul>
                            <li>Whether they are a new taxpayer, meaning if this is their first Income Tax declaration of any kind.</li>
                            <li>The business turnover or total sales during the tax period being declared.</li>
                            <li>The year and quarter for the tax period, which is being declared.</li>
                            </ul>`,
                            `Based on this turnover, the system calculates the tax to be paid, and generates the RRA Reference Number required for paying taxes. `,
                        `<strong>    C) STEP BY STEP DECLARATION GUIDE</strong>`,
                       `<strong> 1)	Step-by-Step guide to declaring and paying Flat Tax or Lump Sum regime or IQP using M-Declaration.</strong>`,
                        `Flat Tax, Lump Sum or Instalment Quarterly Prepayments (IQP) Income Tax can be declared on mobile phones using M-Declaration.`,
                        `<strong>Step 1: Keep records of all income</strong>`,
                        `Keep records of all income to calculate annual turnover.`,
                        `<strong>Step 2: Register for M-Declaration</strong>`,
                        `Using the mobile phone, dial *800#. Select a language, ‘2. Other Business Activities’ and then ‘1. Registration’. Enter the TIN and Rwanda National ID number. This step is only required for first-time users of M-Declaration.`,
                        `<strong>Step 3: M-Declaration of Income Tax</strong>`,
                       `Using the mobile phone, dial *800#. Select a language, ‘2. Other Business Activities’ and then ‘2. Declaration. Enter the tax period, whether the taxpayer is ‘new’ or ‘usual’ to M-Declaration and the tax period business income.`,
                       `<strong>Step 4: Receive payment details and pay taxes</strong>`,
                        `Note the RRA reference number and pay all tax due with E-Payment, MTN Mobile Money, Mobicash, or at a bank.`,
                        `<strong>2)	Step-by-Step guide to declaring and paying Motor Vehicle Income Tax or IQP using M-Declaration</strong>`,
                        ` Motor Vehicle Income Tax must be declared on mobile phones using M-Declaration. The process is the same when declaring Motor Vehicle Income Tax Instalment Quarterly Prepayments (IQP).`,
                        `<strong>  Step 1: Register Motor Vehicle for Transport Income use</strong>`,
                        `Visit any RRA offices and register the motor vehicle for transport income use. This use also requires specific insurance to be purchased for the motor vehicle. This step is only required the first-time using M-Declaration.`,
                        `<strong>Step 2: M-Declaration of Income Tax</strong>`,
                        `Using your mobile phone, dial *800#. Select a language, ‘1. Motor Cycles/Vehicles’. Enter the TIN, number plate of the motor vehicle, tax period and whether you are a ‘new’ taxpayer or a ‘usual taxpayer’.`,
                       `<strong> Step 3: Receive payment details and pay taxes</strong>`,
                        `Note the RRA reference number and pay all tax due with E-Payment, MTN/Airtel Mobile Money, Mobicash, or at a bank.`,
                      `<strong> 3)    Step-by-Step guide to declaring and paying Flat Tax regime using E-Tax </strong>`,
                      `<strong>Step 1: Keep records of all income</strong>`,  
                          `Keep records of all income to calculate annual turnover.`,
                          `<strong>Step 2: Login to <a href=" https://etax.rra.gov.rw"> E-Tax</a></strong>`,
                         ` <strong>Step 3: Complete form and submit</strong>`,
                          `Complete the declaration form and submit the Income Tax declaration.`,
                         ` <strong>Step 4: View acknowledgement receipt and pay taxes</strong>`,
                          `Note the RRA reference number and pay all tax due with E-Payment, MTN/Airtel Mobile Money, Mobicash, or at a bank.`,
                          `<strong>4) Step-by-Step guide to declaring and paying Lump Sum regime using E-Tax</strong>`,
                          `<strong> Step 1: Keep records of all income</strong>`,
                              `Keep records of all income to calculate annual turnover.`,
                             `<strong>Step 2: Login to <a href=" https://etax.rra.gov.rw"> E-Tax</a></strong>`,
                              `<strong>Step 3: Download, complete, validate and save annexures</strong>`,
                             `Download, complete, validate and save any applicable Lump Sum Annexures.`,
                           ` This step is only required if the taxpayer has had any tax withheld and paid on their behalf during the tax period.`,
                            `<strong>  Step 4: Complete declaration form, upload annexures and submit.</strong>`,
                              `Complete the declaration form, upload annexures, confirm accuracy and submit the Income Tax declaration.`,
                              `Only upload annexures if the taxpayer has had any tax withheld and paid on their behalf during the tax period.`,
                             `<strong> Step 5: View acknowledgement receipt and pay taxes</strong>`,
                            `Note the RRA reference number and pay all tax due with E-Payment, MTN/Airtel Mobile Money, Mobicash, or at a bank.`,
                          `<strong>  5)    Step-by-Step guide to declaring and paying Real Regime using E-Tax</strong>`,
                             `<strong> Step 1: Bookkeeping</strong>`,
                              `Ensure accurate bookkeeping of all business matters.`,
                              `<strong>Step 2: Certify the financial statements. </strong>`,
                              `Submit the financial statements to ICPAR members for validation.`,
                              `This step is only required if the taxpayer had annual turnover of more than FRW 600,000,000.`,
                             `<strong>Step 3: Login to <a href=" https://etax.rra.gov.rw"> E-Tax</a></strong>`,
                             `<strong> Step 4: Download, complete, validate and save annexures</strong>`,
                             ` Download, complete, validate and save the applicable Real Regime annexures, including the Balance Sheet, Profit and Loss Statement and Company Representative annexures.`,
                              `<strong>Step 5: Upload certified financials</strong>`,
                             `Approved certifying audit firm upload certified financials on behalf of their clients through their E-Tax portals.`,
                              `<strong>Step 6: Complete form, upload annexures and submit</strong>`,
                             ` Complete the declaration form, upload annexures, confirm accuracy and submit the Income Tax declaration.`,
                             `<strong> Step 7: View acknowledgement receipt and pay taxes</strong>`,
                            `Note the RRA reference number and pay all tax due with E-Payment, MTN/Airtel Mobile Money, Mobicash, or at a bank.`,
                         `<strong>  6)    Step-by-Step guide to declaring and paying Instalment Quarterly Prepayments (IQP) using E-Tax</strong>`,
                        `If the taxpayer has had any tax withheld and paid on their behalf during the tax period, also follow the italics steps.`,
                       `<strong> Step 1: Bookkeeping</strong>`,
                        `Keep records of all tax withheld and paid on their behalf.`,
                      `<strong>Step 2: Login to <a href=" https://etax.rra.gov.rw"> E-Tax</a></strong>`,
                      `<strong>  Step 3: Download, complete, validate and save annexures</strong>`,
                       ` Download, complete, validate and save any applicable IQP Annexures.`,
                      `<strong>   Step 4: Complete declaration form, upload annexures and submit</strong>`,
                        `Complete the declaration form, upload annexures, confirm accuracy and submit the IQP declaration. `,
                      `<strong>   Step 5: View acknowledgement receipt and pay taxes</strong>`,
                        `Note the RRA reference number and pay all tax due with E-Payment, MTN/Airtel Mobile Money, Mobicash, or at a bank.`,

      ],
    },
  },
  {
    id: "userguide-on-paye-declaration-via-ishema-system",
    title: {
      en: "User guide on PAYE declaration",
      fr: "Guide utilisateur sur la déclaration PAYE",
      rw: "Inyandiko y’abakoresha ku gutanga itangazo rya PAYE",
    },
    content: {
      en: [
                      `In this system, a process of declaring PAYE, Pension, Maternity scheme, Medial scheme, and Community Based Health Insurance (CBHI) is using a single declaration at the end of which, a taxpayer gets acknowledgement receipts of each of the contribution and tax above. This is because all of them are based on the employee remuneration by the employer.`,
                          `Refer to the user guide here (add link)`,
                          `The process for declaring PAYE, Pension, Medical, Maternity and CBHI is as follow:`,
                                      `Using any internet browser, go to www.ishema.rssb.rw and input your personal phone number then click on login.`,
                                      `<ul>
                                      
                          <li> Enter Company's TIN and Confirm Company Details: provide company's Tax Identification Number (TIN) and verify the details. Please ensure that the TIN entered is accurate and matches the official records.</li>
                          <li>  Provide Personal Information: provide personal information, including full name, email address, and phone number. Additionally, enter the password you currently use to log in to RRA's e-Tax system.</li>
                          Note that Steps above are one-time processes during initial registration. For subsequent logins, you will only be required to provide your phone number to access the platform.
                          <li> Login: To log in, a One-Time Password (OTP) is needed. To generate the OTP, simply dial *876*4044# on the registered phone. Enter the prompted code, and log in Ishema successfully. Enter this code when prompted, and you will be able to log in successfully.</li>
                          </ul>`,
                          `On the first page of the platform, you will have access to various activities, including:`,
                          `<ul>
                          <li> View your company's information: You can review and manage the details of the company, as well as add additional users to the company's account.</li>
                          <li> Check your compliance status: easily monitor the taxpayer compliance status and track declaration history. This helps to staying informed about the tax obligations and ensure timely filings.</li>
                          <li>  File declarations: The platform allows taxpayer to conveniently file a declaration, making the process efficient and streamlined. A taxpayer can submit tax-related information and document with ease.</li>
                          </ul>`,
                                      `If this is your first time using the ISHEMA system, kindly download the provided Excel template file (Unified annexure). Populate the file with your employees' salary details.`,
                                      `Once completed, select "Choose a file from your computer" and upload the Excel file into the system.
                                      Select the desired month for filing`,
                          `There are two methods to file a declaration:`,
                          `<ul>
                          <li>     Click on the "File declaration" button and select the desired month for filing.</li>
                          <li>Alternatively, you can directly click on the specific month from the screen displayed below to proceed with the declaration.</li>
                          </ul>`,
                                      `Upon uploading the file, the system will validate provided data. In case of accurate data, the system will display “success”. Click “Next” to continue. If any errors are detected in the data, they will be shown on the screen, rectify them by revisiting the Excel file. You will need to correct the errors before re-uploading the file to proceed further.`,
                          
                                      `Review and verify the pre-calculated amounts displayed by the system. These amounts represent the total payment for each scheme. Click "Next" to confirm and proceed.`,
                          `<ul>
                               <li>  Read the message below attentively and ensure that the salary data provided for your employees is true and accurate. If you confirm its accuracy, click "Confirm" to continue.</li>
                               <li> You successfully filed a declaration. Print the acknowledgment receipt for your records or click "View Details" to access additional information about your declaration.</li>
                          </ul>`,
                          `Note that after declaration, a taxpayer can, immediately or after a given time, proceed with a revision. A revision is initiated by clicking on ‘Revision Declaration as is shown in the following image.`,
                         `<strong> Unified Annexures</strong>`,
                          `A unified annexure for PAYE, Pension, Maternity, Medial and CBHI has only one tab for a tax period. It needs to be completed and uploaded as Excel contrary to the annexure of E-tax that needs to be downloaded, validated and saved, then uploaded in E-tax.`,
                          `<ul>
                          <li>         Family Name: Enter the employee’s name.</li>
                           <li>         Another name: Enter the employee’s other name.</li>
                           <li>      RSSB Number: Enter the employee’s Social Security Number (SSN) from RSSB.</li>
                           <li>    NID or Passport: Enter the employee’s National Identity Document (ID) number or employee passport number.</li>
                          <li>  Employee Category:</li>
                          <ul>
                                <li>    P = Permanent,</li>
                               <li>       C = Casual,</li>
                                 <li>     E = Exempted,</li>
                                  <li>    S = Second Employer</li>
                                    </ul>
                          <li>          Is an Employee A Rama Member?</li>
                          <ul>
                               <li>     Y = Yes,</li>
                                <li>      N = No</li>
                                    </ul>
                           <li>        Employee Pays Pension?</li>
                          <ul>
                                 Y = Yes,</li>
                                    N = No</li>
                          </ul>
                          <li> Employee Pays Mat Leave?</li>
                          <ul>
                               <li>     Y = Yes,</li>
                              <li>    N = No</li>
                              <li>    N = No</li>
                          </ul>
                           <li>         Employee Pays CBHI?</li>
                          <ul>
                                <li>     Y = Yes,</li>
                                 <li>     N = No</li>
                          </ul>
                          <li>      Basic Salary: Enter the basic salary of the employee in Rwandan francs during the tax period.</li>
                          <li>    Benefit in Kind Transport:If the employee benefits from access to and use of a motor vehicle provided by the employer during the tax period, enter 10% of the taxable income in FRW, excluding other benefits in kind.</li>
                          <li>       Benefit in Kind House: If the employee benefits from accommodation provided by the employer during the tax period, enter 20% of the taxable income in FRW, excluding other benefits in kind.</li>
                          <li>       Benefit in Kind Others: If the employee benefits from any benefits in kind from the employer other than transport or accommodation during the tax period, these are entered at market value in FRW.</li>
                          <li>    Lump sum Transport: Amount Lump sum allowance.</li>
                          <li>       Other Medical Deductions: Fill the amount if any.</li>
                          <li>       Terminal Benefit End Contract: Fill the amount if any.</li>
                          <li>       Retirement Benefits: Fill the amount if any.</li>
                          <li>       Ejo-Heza Contribution: Fill the amount if any.</li>
                          <li>       Other Pension Funds: Fill the amount if any.</li>
                          </ul>`,
                          `The system itself computes all components of tax and contributions based on legal provision. Upon filing in Ishema, the filed information and payment, if made, are automatically sent to E-Tax [1] `,
                         ` This shall be in the user guides and examples section`,
      ],
    },
  },
  {
    id: "user-guide-declaration",
    title: {
      en: "User guide on VAT declaration ",
      fr: "Guide utilisateur sur la déclaration de TVA",
      rw: "Inyandiko y'uburyo bwo gutangaza TVA",
    },
    content: {
      en: [
        `The declaration is made through<a href=" https://etax.rra.gov.rw"> E-Tax</a>`,
              `<strong>a)	Annexures</strong>`,
                   `Firstly, download the VAT Annexures from the E-Tax website. The VAT Annexure file has five tabs. Only the tabs that are applicable in that tax period need to be completed, validated and saved. `,
              `<strong>  b)	Sales Tab</strong>`,
             ` This tab is applicable for taxpayers who have made sales during the tax period. These must be entered regardless of whether the sales were taxable, exempt, zero-rated or exported.
              This sales data can be entered manually, or can be copied from the Electronic Invoicing System (EIS), a type of EBM Back Office and pasted into the Sales tab.`,

              `The ‘Sales’ tab has 11 columns. Each row is for a separate transaction. For each transaction, enter details on:`,
              `<ul>
              <li>	Buyer TIN :For sales to other businesses, enter the Taxpayer Identification Number (TIN) of the buyer. For sales to final consumers, this can be left empty, where the system will convert it to ‘999999999’ (nine ‘9’s).</li>
              <li>	Buyer Name: As above, for sales to other businesses, enter the name of the buyer. For sales to final consumers, this can be left empty. </li>
              <li>Nature of Goods: Enter a brief description of the goods or services that have been sold. </li>
              <li>Invoice Number:Enter the unique invoice number of the transaction; for example, SDC001000000/001. </li>
              <li>Invoice Date (dd/mm/yyyy):Enter the date of the transaction in the format of dd/mm/yyyy such that 10th April 2017 is entered as 10/04/2017. Any other date format will not be accepted.</li>
              <li>Total Amount of Sales (VAT Exclusive): Enter the value of the transaction, excluding VAT.</li>
              <li>Exempted Sales Amount:  Enter the value of sales of goods or services that were exempt from VAT.</li>
              <li>Zero Rated Sales Amount : Enter the value of sales of goods or services that were zero-rated for VAT purposes. Although exports are also zero-rated, do not include these in this column, instead enter exports in the ‘Exports Amount column’.</li>
              <li>Exports Amount: Enter the value of sales of goods or services that were exported and sold outside Rwanda and therefore zero-rated for VAT purposes. </li>
              <li>	Taxable Sales: Enter the total value of taxable sales. This is equal to ‘Total Amount of Sales (VAT Exclusive)’ minus (‘Exempted Sales Amount’ + ‘Zero Rated Sales Amount’ + ‘Exports Amount’).</li>
              <li>VAT: Enter the total output VAT. This is equal to ‘Taxable Sales’ * 18%. </li>
              </ul>`,

            `<strong>    c) Purchases Tab</strong>`,
              `This tab is applicable to any taxpayer who has purchased inputs from within Rwanda during the tax period for use in their goods and services sold.`,
              `The ‘Purchases’ tab is very similar to the ‘Sales’ tab except that it refers to the locally purchased inputs that have gone into the goods and services listed in ‘Sales’. `,
              `Fill in the details in the same manner as before, except that it is now the Supplier TIN and Supplier Name that is required. In addition, there is no longer differentiation for exempt, zero-rated or exports, just the ‘Amount without VAT’ and the ‘VAT’ paid on local purchases.`,

              `<storng>VAT Importation Tab</storng>`,
              `This tab is applicable for any taxpayer who has imported inputs during the tax period for use in their goods and services sold.`, `This tab uses information from the customs declaration of the imported inputs.`,

              `The ‘VAT Importation’ tab has 7 columns. Each row is for a separate import transaction. For each transaction, enter details on:`,
               `<ul>
              <li>	Customs Station: Enter the border post where the goods or services were imported. This is listed under the ‘Office of Destination’ in the top right of the customs declaration.</li> 
               <li>	Customs Declaration (DD COM) Number: Enter the unique customs declaration number, for example: ‘C39012’. This is listed under the ‘Customs Reference’ in the top right of the customs declaration. </li>
               <li>	Customs Declaration Date : Enter the date of the importation, which must be entered in the format of DD/MM/YYYY such that 10th April 2017 is entered as 10/04/2017. Any other date format will not be accepted. This is listed next to the ‘Customs Reference’ in the top right of the customs declaration. </li>
               <li>	Nature of Goods : Enter a brief description of the goods that have been imported. This is listed in the ‘Packages and descriptions of goods’ section in the middle of the customs declaration.</li>
               <li>	Origin : Enter the name of the country where the goods or services purchased from. This means that if a product first comes from the United Kingdom but arrives via boat to Kenya and lorry through Uganda to the Gatuna border, the origin country is the United Kingdom. This is listed under the ‘Country of Origin’ or ‘Cty. orig. Code’ in the middle of the customs declaration. </li>
               <li>	Customs Value (CIF) : Enter the value of the goods or services upon entering Rwanda in Rwandan Francs. CIF stands for Cost, Insurance and Freight which means that this value includes the cost of the goods and services from when they originated, but also includes the costs of insurance and freight or transport in getting the goods to Rwanda. The value in FRW is under the ‘Statistical Value’ in the middle right of the customs declaration.</li>
               <li>VAT Paid : Enter the VAT paid on the imports. This is equal to the ‘V02’ Amount in the ‘Calculation of Taxes’ section in the middle of the customs declaration.</li> 
               </ul>`,
              `After all the applicable annexures have been completed, validated and saved in the folder C:/RRA in the user’s local machine, the taxpayer can return to E-Tax to complete the declaration.`,
              `The declaration form requires similar data to the annexures that have previously been completed. The important distinction is that in the declaration form, the total combined values for all transactions during that tax period must be entered. Once all relevant white boxes have been entered, click ‘save’ to calculate the grey boxes automatically. `,

      ],
    },
  },
]

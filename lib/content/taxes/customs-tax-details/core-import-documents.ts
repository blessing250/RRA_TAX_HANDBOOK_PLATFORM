import type { LocalTaxDetailSection } from "@/lib/content/taxes/local-tax-details/shared"

export const coreImportDocumentsSection: LocalTaxDetailSection = {
  id: "core-import-documents",
  title: {
    en: "Core Import Documents",
    fr: "Documents d'importation essentiels",
    rw: "Inyandiko z'ingenzi zisabwa ku bicuruzwa bitumizwa mu mahanga",
  },
  content: {
    en: [
      `<ul>
        <li><strong>Tax Identification Number (TIN):</strong> Your active importer TIN must be on file with RRA.</li>
        <li><strong>Commercial Invoice (Original):</strong> Shows the supplier, buyer, item description, quantity, currency, total value, and Incoterms.</li>
        <li><strong>Packing List:</strong> Details the weight, dimensions, package count, and itemized contents of each box.</li>
        <li><strong>Bill of Lading (BOL) or Airway Bill (AWB):</strong> Serves as the transport contract and cargo receipt (Bill of Lading for sea freight; Airway Bill for air freight).</li>
        <li><strong>Certificate of Origin:</strong> Required if you are claiming preferential tariff rates under the EAC, COMESA, or African Continental Free Trade Area (AfCFTA) trade agreements.</li>
        <li><strong>Import Permit or License:</strong> Varies by product type (e.g., electronic approval from the Rwanda FDA for pharmaceuticals or phytosanitary certificates for agricultural products).</li>
      </ul>`,
    ],
  },
}

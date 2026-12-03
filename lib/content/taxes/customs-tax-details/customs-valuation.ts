import type { LocalTaxDetailSection } from "@/lib/content/taxes/local-tax-details/shared"

export const customsValuationSection: LocalTaxDetailSection = {
  id: "customs-valuation",
  title: {
    en: "Customs Valuation",
    fr: "Evaluation en douane",
    rw: "Agaciro k'ibicuruzwa bya gasutamo",
  },
  content: {
    en: [
      `Customs valuation is the process of determining the value of imported goods for the purpose of calculating and levying ad valorem customs duties, which are charged as a percentage of the goods’ customs value.`,
      `<strong>Rules of Customs Valuation</strong>`,
      `<strong>1. Transaction Value Method</strong>`,
      `The customs value is based on the actual price paid or payable for the imported goods, with any required adjustments.`,
      `<strong>2. Identical Goods Method</strong>`,
      `If the actual price cannot be used, Customs determines the value using the transaction value of identical goods exported to the importing country at or around the same time. The goods must be the same in physical characteristics, quality and reputation, although minor differences in appearance are allowed.`,
      `<strong>3. Similar Goods Method</strong>`,
      `If the first two methods cannot be used, Customs determines the value using the transaction value of similar goods that perform the same functions and can be commercially substituted for the imported goods. Their quality, reputation and trademarks are considered, and they must be produced in the same country as the goods being valued.`,
      `<strong>4. Application of Methods 5 and 6 — Reversing the order</strong>`,
      `The importer may request that Customs reverse the order of the Deductive Value Method and the Computed Value Method, where permitted.`,
      `<strong>5. Deductive Value Method</strong>`,
      `Customs determines the value based on the unit price at which the imported goods, identical goods or similar goods are sold in the greatest total quantity in the importing country to unrelated buyers, after the required deductions.`,
      `<strong>6. Computed Value Method</strong>`,
      `Customs determine the value based on the cost of producing the imported goods, plus the profit and general expenses usually reflected in sales of goods of the same class or kind from the exporting country to the importing country.`,
      `<strong>7. Fallback Method</strong>`,
      `If the previous methods cannot determine the customs value, Customs uses reasonable means consistent with the principles and general provisions of the valuation agreement, based on data available in the importing country.`,
    ],
  },
}

import { borderPostsAndDryPortsSection } from "@/lib/content/taxes/customs-tax-details/border-posts-and-dry-ports"
import { customsClearingAgentsSection } from "@/lib/content/taxes/customs-tax-details/customs-clearing-agents"
import { customsFacilitiesSection } from "@/lib/content/taxes/customs-tax-details/customs-facilities"
import { customsPenaltiesSection } from "@/lib/content/taxes/customs-tax-details/customs-penalties"
import { customsValuationSection } from "@/lib/content/taxes/customs-tax-details/customs-valuation"
import { coreImportDocumentsSection } from "@/lib/content/taxes/customs-tax-details/core-import-documents"
import { typesOfCustomsDutiesSection } from "@/lib/content/taxes/customs-tax-details/types-of-customs-duties"
import type { LocalTaxDetailSection } from "@/lib/content/taxes/local-tax-details/shared"

const customsFacilitationsSection: LocalTaxDetailSection = {
  ...customsFacilitiesSection,
  title: {
    ...customsFacilitiesSection.title,
    en: "Customs facilitations",
  },
  content: {
    ...customsFacilitiesSection.content,
    en: [
      ...(customsFacilitiesSection.content?.en ?? []),

    ],
  },
}

const customsAgentsSection: LocalTaxDetailSection = {
  ...customsClearingAgentsSection,
  title: {
    ...customsClearingAgentsSection.title,
    en: "Customs Agents",
  },
}

export const customsTaxSections: LocalTaxDetailSection[] = [
  typesOfCustomsDutiesSection,
  customsValuationSection,
  borderPostsAndDryPortsSection,
  customsAgentsSection,
  customsFacilitationsSection,
  customsPenaltiesSection,
  coreImportDocumentsSection,
]

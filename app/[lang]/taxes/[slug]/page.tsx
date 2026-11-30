import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

import { Container } from '@/components/layout/container';
import { HandbookAccordion } from '@/components/handbook/handbook-accordion';
import { HandbookBreadcrumb } from '@/components/handbook/handbook-breadcrumb';
import { HandbookPageLayout } from '@/components/handbook/handbook-page-layout';
import { HandbookSection } from '@/components/handbook/handbook-section';
import { PageHero } from '@/components/handbook/page-hero';
import { RelatedTopics } from '@/components/handbook/related-topics';
import { TableOfContents } from '@/components/handbook/table-of-contents';
import {
  localizedParagraphs,
  localizedText,
  getLocalizedTopic,
  getLocalizedTopics,
} from '@/lib/content/handbook';
import { centralGovernmentTaxesPage } from '@/lib/content/taxes/central-government-taxes';
import { taxTopics } from '@/lib/content/taxes';
import { getCentralTaxDetailPage } from '@/lib/content/taxes/central-tax-details/index';
import { getLocalTaxDetailPage } from '@/lib/content/taxes/local-tax-details/index';
import { centralGovernmentTaxSlugs, domesticTaxesPage } from '@/lib/content/taxes/domestic-taxes';
import {
  localGovernmentTaxSections,
  localGovernmentTaxSlugs,
  localGovernmentTaxesPage,
} from '@/lib/content/taxes/local-government-taxes';
import { getDictionary } from '@/lib/i18n/get-dictionary';
import { isLocale, locales, type Locale } from '@/lib/i18n/config';

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    taxTopics
      .filter((topic) => topic.slug !== 'domestic-taxes')
      .map((topic) => ({
        lang,
        slug: topic.slug,
      })),
  );
}

export default async function TaxTopicPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const locale = lang as Locale;
  const dict = getDictionary(locale);

  if (slug === 'domestic-taxes') {
    notFound();
  }

  const topic = getLocalizedTopic(slug, locale);

  if (!topic) {
    notFound();
  }

  const allTopics = getLocalizedTopics(locale);
  const relatedTopics = allTopics.filter((item) => topic.relatedSlugs?.includes(item.slug));
  const isDomesticTaxChild =
    centralGovernmentTaxSlugs.some((itemSlug) => itemSlug === slug) ||
    slug === 'local-government-taxes' ||
    localGovernmentTaxSlugs.some((itemSlug) => itemSlug === slug);
  const centralTaxDetailPage = getCentralTaxDetailPage(slug);
  const localTaxDetailPage = getLocalTaxDetailPage(slug);

  if (slug === 'central-government-taxes') {
    const taxItems = centralGovernmentTaxSlugs
      .map((itemSlug) => getLocalizedTopic(itemSlug, locale))
      .filter((item) => item !== undefined);

    return (
      <HandbookPageLayout
        title={localizedText(centralGovernmentTaxesPage.title, locale)}
        summary={
          <HandbookSection paragraphs={localizedParagraphs(centralGovernmentTaxesPage.summary, locale)} />
        }
        breadcrumbs={[
          { label: dict.nav.home, href: `/${locale}` },
          { label: dict.nav.taxes, href: `/${locale}/taxes` },
          {
            label: localizedText(domesticTaxesPage.title, locale),
            href: `/${locale}/taxes/domestic-taxes`,
          },
          { label: localizedText(centralGovernmentTaxesPage.title, locale) },
        ]}
        lastUpdated={localizedText(centralGovernmentTaxesPage.lastUpdated, locale)}
      >
        <HandbookAccordion
          variant="minimal"
          items={taxItems.map((item) => ({
            value: item.slug,
            title: item.titleText,
            content: (
              <div
                id={item.slug}
                className="scroll-mt-28 space-y-4 text-sm leading-7 text-rra-black sm:text-base"
              >
                <p>
                  {item.summaryText}{' '}
                  <Link
                    href={`/${locale}/taxes/${item.slug}`}
                    className="text-rra-light-blue underline underline-offset-2 hover:text-rra-blue"
                  >
                    {localizedText(centralGovernmentTaxesPage.readMoreLabel, locale)}
                  </Link>
                  .
                </p>
              </div>
            ),
          }))}
        />
      </HandbookPageLayout>
    );
  }

  if (centralTaxDetailPage) {
    const title = localizedText(centralTaxDetailPage.title, locale);

    return (
      <HandbookPageLayout
        title={title}
        summary={
          <HandbookSection
            paragraphs={centralTaxDetailPage.intro[locale] ?? centralTaxDetailPage.intro.en ?? []}
          />
        }
        breadcrumbs={[
          { label: dict.nav.home, href: `/${locale}` },
          { label: dict.nav.taxes, href: `/${locale}/taxes` },
          {
            label: localizedText(domesticTaxesPage.title, locale),
            href: `/${locale}/taxes/domestic-taxes`,
          },
          {
            label: localizedText(
              {
                en: 'Central Government Taxes',
                fr: 'Impots du gouvernement central',
                rw: 'Imisoro ya leta',
              },
              locale,
            ),
            href: `/${locale}/taxes/central-government-taxes`,
          },
          { label: title },
        ]}
        lastUpdated={localizedText(centralTaxDetailPage.lastUpdated, locale)}
      >
        <HandbookAccordion
          variant="minimal"
          items={centralTaxDetailPage.sections.map((section) => ({
            value: section.id,
            title: localizedText(section.title, locale),
            content: (
              <HandbookSection
                id={section.id}
                paragraphs={section.content?.[locale] ?? section.content?.en ?? []}
              />
            ),
          }))}
        />
      </HandbookPageLayout>
    );
  }

  if (slug === 'local-government-taxes') {
    const localGovernmentIntro = localGovernmentTaxesPage.intro as Partial<
      Record<Locale, string[]>
    >;
    const localTaxItems = localGovernmentTaxSlugs
      .map((itemSlug) => getLocalizedTopic(itemSlug, locale))
      .filter((item) => item !== undefined);

    const renderLocalDetail = (
      detailSlug: string,
      sectionIds: string[] = [],
      includeIntro = true,
    ): ReactNode => {
      const detail = getLocalTaxDetailPage(detailSlug);

      if (!detail) {
        return null;
      }

      return (
        <div className="space-y-5 text-sm leading-7 text-rra-black sm:text-base">
          {includeIntro && (
            <HandbookSection
              paragraphs={localizedParagraphs(detail.intro, locale)}
            />
          )}
          {detail.sections
            .filter((section) => sectionIds.includes(section.id))
            .map((section) => (
              <section key={section.id} className="space-y-2">
                <h3 className="font-semibold text-rra-black">
                  {localizedText(section.title, locale)}
                </h3>
                <HandbookSection
                  paragraphs={localizedParagraphs(section.content ?? {}, locale)}
                />
              </section>
            ))}
        </div>
      );
    };

    const localSectionContent: Record<string, ReactNode> = {
      'types-of-taxes-levied-by-decentralised-entities': (
        <div className="scroll-mt-28 space-y-4 text-sm leading-7 text-rra-black sm:text-base">
          <p>{localizedText({ en: 'Taxes levied by decentralised entities include:' }, locale)}</p>
          <ul className="list-disc space-y-1 pl-6">
            {localTaxItems.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/${locale}/taxes/${item.slug}`}
                  className="text-rra-light-blue underline underline-offset-2 hover:text-rra-blue"
                >
                  {item.titleText}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ),
      registration: (
        <HandbookSection
          id="registration"
          paragraphs={[
             ` To register, visit any RRA offices with either a Rwandan ID or Passport. `,
             `If you forgot your password, you can reset it <a href="https://localgov.rra.gov.rw/forgetPassword" target="_blank" className="text-rra-light-blue underline underline-offset-2 hover:text-rra-blue">here</a> and receive a new password by SMS or email`,


          ]}
        />
      ),
      declaration: (
        <HandbookSection
          id="declaration"
          paragraphs={[
            `Each of the Decentralised Entities Taxes listed above, and many of the Decentralised Entities fees, must be declared using the Local Government Taxes (LGT) system accessed <a href="https://localgov.rra.gov.rw/" target="_blank" rel="noopener noreferrer">here</a> or use M-declaration.`,
          ]}
        />
      ),
      'fees-levied-by-decentralized-entities': renderLocalDetail(
        'fees-levied-by-decentralized-entities',
        [
          'third-parties-that-collect-decentralised-entities-fees',
          'declaration-and-payment',
          'decentralized-entities-fees-and-rates',
        ],
      ),
      'penalties-and-fines': renderLocalDetail(
        'fees-levied-by-decentralized-entities',
        ['penalties-and-fines'],
        false,
      ),
      'domestic-tax-centers': renderLocalDetail('domestic-tax-centers'),
    };

    return (
      <HandbookPageLayout
        title={localizedText(localGovernmentTaxesPage.title, locale)}
        summary={<HandbookSection paragraphs={localGovernmentIntro[locale] ?? localGovernmentIntro.en ?? []} />}
        breadcrumbs={[
          { label: dict.nav.home, href: `/${locale}` },
          { label: dict.nav.taxes, href: `/${locale}/taxes` },
          {
            label: localizedText(domesticTaxesPage.title, locale),
            href: `/${locale}/taxes/domestic-taxes`,
          },
          { label: localizedText(localGovernmentTaxesPage.title, locale) },
        ]}
        lastUpdated={localizedText(localGovernmentTaxesPage.lastUpdated, locale)}
      >
        <HandbookAccordion
          variant="minimal"
          items={localGovernmentTaxSections.map((section) => ({
            value: section.id,
            title: localizedText(section.title, locale),
            content: localSectionContent[section.id],
          }))}
        />
      </HandbookPageLayout>
    );
  }

  if (localTaxDetailPage) {
    const title = localizedText(localTaxDetailPage.title, locale);
    const isCustomsTaxPage = localTaxDetailPage.slug === 'customs-taxes';

    return (
      <HandbookPageLayout
        title={title}
        summary={
          <HandbookSection paragraphs={localTaxDetailPage.intro[locale] ?? localTaxDetailPage.intro.en ?? []} />
        }
        breadcrumbs={[
          { label: dict.nav.home, href: `/${locale}` },
          { label: dict.nav.taxes, href: `/${locale}/taxes` },
          ...(!isCustomsTaxPage
            ? [
                {
                  label: localizedText(domesticTaxesPage.title, locale),
                  href: `/${locale}/taxes/domestic-taxes`,
                },
                {
                  label: localizedText(localGovernmentTaxesPage.title, locale),
                  href: `/${locale}/taxes/local-government-taxes`,
                },
              ]
            : []),
          { label: title },
        ]}
        lastUpdated={localizedText(localTaxDetailPage.lastUpdated, locale)}
      >
        {localTaxDetailPage.sections.length > 0 ? (
          <HandbookAccordion
            variant="minimal"
            items={localTaxDetailPage.sections.map((section) => ({
              value: section.id,
              title: localizedText(section.title, locale),
              content: (
                <HandbookSection
                  id={section.id}
                  paragraphs={section.content?.[locale] ?? section.content?.en ?? []}
                />
              ),
            }))}
          />
        ) : null}
      </HandbookPageLayout>
    );
  }

  return (
    <>
      <PageHero
        title={topic.titleText}
        summary={topic.summaryText}
        breadcrumb={
          <HandbookBreadcrumb
            items={[
              { label: dict.nav.home, href: `/${locale}` },
              { label: dict.nav.taxes, href: `/${locale}/taxes` },
              ...(isDomesticTaxChild
                ? [
                    {
                      label: localizedText(domesticTaxesPage.title, locale),
                      href: `/${locale}/taxes/domestic-taxes`,
                    },
                  ]
                : []),
              { label: topic.titleText },
            ]}
          />
        }
      />
      <Container className="py-8 sm:py-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
          <article className="min-w-0">
            <HandbookAccordion
              defaultValue={topic.sections[0]?.id}
              items={topic.sections.map((section) => ({
                value: section.id,
                title: section.titleText,
                content: <HandbookSection id={section.id} paragraphs={section.paragraphs} />,
              }))}
            />
          </article>

          <div className="lg:sticky lg:top-24">
            <TableOfContents
              heading={dict.common.tableOfContents}
              items={topic.sections.map((section) => ({
                id: section.id,
                title: section.titleText,
              }))}
            />
          </div>
        </div>

        <div className="mt-10">
          <RelatedTopics
            heading={dict.common.relatedTopics}
            lang={locale}
            topics={relatedTopics}
          />
        </div>
      </Container>
    </>
  );
}

import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Hero } from '@/components/marketing/hero'
import { StatsBand } from '@/components/marketing/stats-band'
import { ProcessSection } from '@/components/marketing/process-section'
import { FeaturesGrid } from '@/components/marketing/features-grid'
import { RolesGrid } from '@/components/marketing/roles-grid'
import { PricingCards } from '@/components/marketing/pricing-cards'
import { FaqSection } from '@/components/marketing/faq-section'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta' })
  return {
    title: t('title'),
    description: t('description'),
  }
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <Hero />
      <StatsBand />
      <ProcessSection />
      <FeaturesGrid />
      <RolesGrid />
      <PricingCards />
      <FaqSection />
    </>
  )
}

'use client'

import { useTranslations, useLocale } from 'next-intl'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { AppLinkButton } from '@/components/layout/app-link-button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export function PricingCards() {
  const t = useTranslations('pricing')
  const locale = useLocale()

  return (
    <section id='pricing' className='border-b py-20'>
      <div className='container'>
        <div className='mb-12 text-center'>
          <h2 className='text-3xl font-bold tracking-tight'>{t('title')}</h2>
          <p className='mt-2 text-muted-foreground'>{t('subtitle')}</p>
        </div>

        <div className='grid gap-6 lg:grid-cols-3'>
          {[0, 1, 2].map((i) => {
            const isPopular = i === 1
            const tierId = ['starter', 'pro', 'enterprise'][i]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card
                  className={cn(
                    'relative h-full',
                    isPopular && 'border-foreground ring-2 ring-foreground',
                  )}
                >
                  {isPopular && (
                    <span className='absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-foreground px-3 py-0.5 text-xs font-medium text-background'>
                      {t('popular')}
                    </span>
                  )}
                  <CardHeader>
                    <CardTitle>{t(`tiers.${i}.name`)}</CardTitle>
                    <CardDescription>{t(`tiers.${i}.description`)}</CardDescription>
                    <div className='pt-4'>
                      <span className='text-4xl font-bold'>
                        {locale === 'bn' ? '৳' : 'BDT '}
                        {t(`tiers.${i}.price`)}
                      </span>
                      <span className='text-muted-foreground'>/{t('monthly')}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className='space-y-3'>
                      {[0, 1, 2, 3, 4].map((j) => (
                        <li key={j} className='flex items-start gap-2 text-sm'>
                          <Check className='mt-0.5 h-4 w-4 shrink-0' />
                          {t(`tiers.${i}.features.${j}`)}
                        </li>
                      ))}
                    </ul>
                    <div className='mt-6'>
                      <AppLinkButton
                        plan={tierId}
                        variant={isPopular ? 'default' : 'outline'}
                        className='w-full'
                      >
                        {t('cta')}
                      </AppLinkButton>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

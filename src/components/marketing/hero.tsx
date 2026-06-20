'use client'

import { useEffect, useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion } from 'framer-motion'
import {
  ClipboardList,
  QrCode,
  ScanLine,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { AppLinkButton } from '@/components/layout/app-link-button'
import { Button } from '@/components/ui/button'

const icons = [ClipboardList, QrCode, ScanLine, ShieldCheck, Truck]

export function Hero() {
  const t = useTranslations('hero')
  const locale = useLocale()
  const steps = useTranslations('process.simpleSteps')
  const [active, setActive] = useState(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return
    const id = setInterval(() => setActive((a) => (a + 1) % 5), 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className='relative overflow-hidden border-b py-20 md:py-28'>
      <div className='absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]' />

      <div className='container'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className='mx-auto max-w-3xl text-center'
        >
          <span className='mb-4 inline-block rounded-full border px-3 py-1 text-xs font-medium'>
            {t('badge')}
          </span>
          <h1
            className={`text-3xl font-bold tracking-tight md:text-5xl md:leading-tight ${locale === 'bn' ? 'font-[family-name:var(--font-noto-bengali)]' : ''}`}
          >
            {t('title')}
          </h1>
          <p className='mt-4 text-lg text-muted-foreground'>{t('subtitle')}</p>
          <div className='mt-8 flex flex-wrap justify-center gap-3'>
            <AppLinkButton size='lg'>{t('ctaDemo')}</AppLinkButton>
            <Button variant='outline' size='lg' asChild>
              <a href='#pricing'>{t('ctaPricing')}</a>
            </Button>
          </div>
        </motion.div>

        <div className='mt-16 flex flex-wrap justify-center gap-2 md:gap-3'>
          {[0, 1, 2, 3, 4].map((i) => {
            const Icon = icons[i]
            const isActive = active === i
            return (
              <motion.div
                key={i}
                animate={{
                  scale: isActive ? 1.05 : 1,
                  opacity: isActive ? 1 : 0.5,
                }}
                className={`flex min-w-[100px] flex-col items-center rounded-lg border px-3 py-3 transition-colors md:min-w-[120px] ${
                  isActive ? 'border-foreground bg-foreground text-background ring-2 ring-foreground ring-offset-2' : 'bg-card'
                }`}
              >
                <Icon className='mb-1 h-5 w-5' />
                <span className='text-[10px] font-bold md:text-xs'>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className='mt-1 text-center text-xs font-medium leading-tight'>
                  {steps(`${i}.title`)}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

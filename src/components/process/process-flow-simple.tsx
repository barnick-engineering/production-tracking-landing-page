'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion } from 'framer-motion'
import {
  ClipboardList,
  QrCode,
  ScanLine,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const icons = [ClipboardList, QrCode, ScanLine, ShieldCheck, Truck]

export function ProcessFlowSimple() {
  const t = useTranslations('process')
  const locale = useLocale()
  const [active, setActive] = useState(0)

  return (
    <div>
      <div className='mb-8 text-center'>
        <h3 className='text-xl font-bold'>{t('simpleTitle')}</h3>
        <p className='mt-1 text-muted-foreground'>{t('simpleSubtitle')}</p>
      </div>

      <div className='grid gap-4 lg:grid-cols-5'>
        {[0, 1, 2, 3, 4].map((i) => {
          const Icon = icons[i]
          const isActive = active === i
          return (
            <motion.button
              key={i}
              type='button'
              onClick={() => setActive(i)}
              whileHover={{ scale: 1.02 }}
              className={cn(
                'relative rounded-xl border p-4 text-left transition-all',
                isActive
                  ? 'border-foreground bg-foreground text-background ring-2 ring-foreground ring-offset-2'
                  : 'bg-card hover:border-foreground/30',
              )}
            >
              <span className='text-xs font-bold opacity-70'>
                {String(i + 1).padStart(2, '0')}
              </span>
              <Icon className='my-2 h-6 w-6' />
              <h4
                className={`font-semibold ${locale === 'bn' ? 'font-[family-name:var(--font-noto-bengali)]' : ''}`}
              >
                {t(`simpleSteps.${i}.title`)}
              </h4>
              {locale === 'bn' && (
                <p className='mt-0.5 text-xs opacity-70'>{t(`simpleSteps.${i}.titleEn`)}</p>
              )}
              <p className='mt-2 text-xs opacity-80'>{t(`simpleSteps.${i}.description`)}</p>
              <p className='mt-2 text-[10px] font-medium uppercase tracking-wide opacity-60'>
                {t(`simpleSteps.${i}.role`)}
              </p>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

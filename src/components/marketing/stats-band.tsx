'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'

const statKeys = ['stages', 'wip', 'export', 'timezone'] as const

export function StatsBand() {
  const t = useTranslations('stats')

  return (
    <section className='border-b bg-muted/40 py-12'>
      <div className='container'>
        <div className='grid grid-cols-2 gap-8 md:grid-cols-4'>
          {statKeys.map((key, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className='text-center'
            >
              <div className='text-3xl font-bold tracking-tight md:text-4xl'>
                {t(`${key}.value`)}
              </div>
              <div className='mt-1 text-sm text-muted-foreground'>{t(`${key}.label`)}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function RolesGrid() {
  const t = useTranslations('roles')

  return (
    <section className='border-b py-20 bg-muted/20'>
      <div className='container'>
        <div className='mb-12 text-center'>
          <h2 className='text-3xl font-bold tracking-tight'>{t('title')}</h2>
          <p className='mt-2 text-muted-foreground'>{t('subtitle')}</p>
        </div>
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'>
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Card className='h-full text-center'>
                <CardHeader>
                  <CardTitle className='text-sm'>{t(`items.${i}.title`)}</CardTitle>
                  <CardDescription className='text-xs'>
                    {t(`items.${i}.description`)}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <span className='inline-block rounded-full border px-2 py-0.5 text-[10px] font-medium'>
                    {t(`items.${i}.stages`)}
                  </span>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

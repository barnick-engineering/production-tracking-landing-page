'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import {
  ClipboardList,
  FileText,
  ScanLine,
  LayoutDashboard,
  Calendar,
  Download,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const featureIcons = [ClipboardList, FileText, ScanLine, LayoutDashboard, Calendar, Download]

export function FeaturesGrid() {
  const t = useTranslations('features')

  return (
    <section id='features' className='border-b py-20'>
      <div className='container'>
        <div className='mb-12 text-center'>
          <h2 className='text-3xl font-bold tracking-tight'>{t('title')}</h2>
          <p className='mt-2 text-muted-foreground'>{t('subtitle')}</p>
        </div>
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const Icon = featureIcons[i]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Card className='h-full transition-colors hover:border-foreground/30'>
                  <CardHeader>
                    <div className='mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-muted'>
                      <Icon className='h-5 w-5' />
                    </div>
                    <CardTitle className='text-base'>{t(`items.${i}.title`)}</CardTitle>
                    <CardDescription>{t(`items.${i}.description`)}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

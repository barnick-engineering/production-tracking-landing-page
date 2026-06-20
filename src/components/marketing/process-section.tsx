'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { ProcessFlowSimple } from '@/components/process/process-flow-simple'
import { StagePipelineAnimated } from '@/components/process/stage-pipeline-animated'
import { ScanQcDashboardStory } from '@/components/process/scan-qc-dashboard-story'

export function ProcessSection() {
  const t = useTranslations('process')

  return (
    <section id='process' className='border-b py-20'>
      <div className='container'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className='mb-12 text-center'
        >
          <h2 className='text-3xl font-bold tracking-tight'>{t('title')}</h2>
          <p className='mt-2 text-muted-foreground'>{t('subtitle')}</p>
        </motion.div>

        <ProcessFlowSimple />
        <StagePipelineAnimated />
        <ScanQcDashboardStory />
      </div>
    </section>
  )
}

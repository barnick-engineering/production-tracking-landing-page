'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { ScanLine, ShieldCheck, BarChart3 } from 'lucide-react'
import { cn } from '@/lib/utils'

const panelIcons = [ScanLine, ShieldCheck, BarChart3]

export function ScanQcDashboardStory() {
  const t = useTranslations('process')
  const [active, setActive] = useState(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return
    const id = setInterval(() => setActive((a) => (a + 1) % 3), 4000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className='mt-16'>
      <div className='mb-8 text-center'>
        <h3 className='text-xl font-bold'>{t('storyTitle')}</h3>
        <p className='text-muted-foreground'>{t('storySubtitle')}</p>
      </div>

      <div className='grid gap-4 md:grid-cols-3'>
        {[0, 1, 2].map((i) => {
          const Icon = panelIcons[i]
          const isActive = active === i
          return (
            <motion.div
              key={i}
              animate={{
                scale: isActive ? 1.02 : 1,
                opacity: isActive ? 1 : 0.45,
              }}
              onClick={() => setActive(i)}
              className={cn(
                'cursor-pointer rounded-xl border p-6 transition-shadow',
                isActive && 'border-foreground ring-2 ring-foreground ring-offset-2 shadow-lg',
              )}
            >
              <div
                className={cn(
                  'mb-4 flex h-12 w-12 items-center justify-center rounded-lg',
                  isActive ? 'bg-foreground text-background' : 'bg-muted',
                )}
              >
                <Icon className='h-6 w-6' />
              </div>
              <h4 className='font-bold'>{t(`storyPanels.${i}.title`)}</h4>
              <p className='mt-2 text-sm text-muted-foreground'>
                {t(`storyPanels.${i}.description`)}
              </p>

              {i === 0 && isActive && (
                <div className='mt-4 space-y-2 rounded-lg border bg-background p-3 font-mono text-xs'>
                  <div className='flex justify-between'>
                    <span>PO-2024-001-CUT-042</span>
                    <span className='text-green-600'>PASS</span>
                  </div>
                  <div className='h-16 rounded border border-dashed bg-muted/50' />
                </div>
              )}
              {i === 1 && isActive && (
                <div className='mt-4 space-y-1 rounded-lg border bg-background p-3 text-xs'>
                  <div className='flex justify-between'>
                    <span>Skip stitch</span>
                    <span className='text-red-600'>2 pcs</span>
                  </div>
                  <div className='flex justify-between text-muted-foreground'>
                    <span>Open seam</span>
                    <span>1 pc</span>
                  </div>
                </div>
              )}
              {i === 2 && isActive && (
                <div className='mt-4 space-y-2 rounded-lg border bg-background p-3'>
                  <div className='flex h-8 items-end gap-1'>
                    {[40, 65, 30, 80, 55].map((h, j) => (
                      <div
                        key={j}
                        className='flex-1 rounded-sm bg-foreground/80'
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <p className='text-center text-[10px] text-muted-foreground'>WIP by stage</p>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

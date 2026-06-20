'use client'

import { useCallback, useEffect, useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const STAGE_COUNT = 9

export function StagePipelineAnimated() {
  const t = useTranslations('process')
  const locale = useLocale()
  const [activeIdx, setActiveIdx] = useState(0)
  const [playing, setPlaying] = useState(false)

  const tick = useCallback(() => {
    setActiveIdx((i) => (i + 1) % STAGE_COUNT)
  }, [])

  useEffect(() => {
    if (!playing) return
    const id = setInterval(tick, 1200)
    return () => clearInterval(id)
  }, [playing, tick])

  return (
    <div className='mt-16'>
      <div className='mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center'>
        <div>
          <h3 className='text-xl font-bold'>{t('pipelineTitle')}</h3>
          <p className='text-muted-foreground'>{t('pipelineSubtitle')}</p>
        </div>
        <Button
          variant='outline'
          size='sm'
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? (
            <>
              <Pause className='h-4 w-4' /> {t('pause')}
            </>
          ) : (
            <>
              <Play className='h-4 w-4' /> {t('play')}
            </>
          )}
        </Button>
      </div>

      <div className='no-scrollbar overflow-x-auto pb-4'>
        <div className='flex min-w-max items-start gap-1 px-1'>
          {Array.from({ length: STAGE_COUNT }).map((_, i) => {
            const isActive = activeIdx === i
            const isPast = i < activeIdx
            const isLast = i === STAGE_COUNT - 1
            return (
              <div key={i} className='flex items-center'>
                <button
                  type='button'
                  onClick={() => {
                    setPlaying(false)
                    setActiveIdx(i)
                  }}
                  className='flex w-24 flex-col items-center sm:w-28'
                >
                  <motion.div
                    animate={{
                      scale: isActive ? 1.15 : 1,
                    }}
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold transition-colors',
                      isActive && 'bg-foreground text-background ring-4 ring-foreground/20',
                      isPast && !isActive && 'bg-muted-foreground text-background',
                      !isActive && !isPast && 'border-2 border-muted-foreground/30 bg-background',
                    )}
                  >
                    {i + 1}
                  </motion.div>
                  <span
                    className={cn(
                      'mt-2 text-center text-[10px] font-medium leading-tight sm:text-xs',
                      isActive && 'font-bold',
                    )}
                  >
                    {t(`stages.${i}.title`)}
                  </span>
                </button>
                {!isLast && (
                  <div
                    className={cn(
                      'mx-0.5 h-0.5 w-4 shrink-0 sm:w-6',
                      isPast ? 'bg-foreground' : 'bg-border',
                    )}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>

      <AnimatePresence mode='wait'>
        <motion.div
          key={activeIdx}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className='mt-6 rounded-xl border bg-muted/30 p-6'
        >
          <div className='flex flex-wrap items-baseline gap-2'>
            <h4 className='text-lg font-bold'>{t(`stages.${activeIdx}.title`)}</h4>
            <span className='text-sm text-muted-foreground'>
              ({t(`stages.${activeIdx}.titleEn`)})
            </span>
          </div>
          <p className='mt-2 text-muted-foreground'>{t(`stages.${activeIdx}.description`)}</p>
          <p className='mt-3 text-sm font-medium'>
            {locale === 'bn' ? 'দায়িত্ব:' : 'Role:'}{' '}
            <span className='text-muted-foreground'>{t(`stages.${activeIdx}.role`)}</span>
          </p>
        </motion.div>
      </AnimatePresence>

      <ul className='mt-6 grid gap-2 sm:grid-cols-2'>
        {(['qr', 'pass', 'reject', 'time'] as const).map((key) => (
          <li key={key} className='flex items-start gap-2 text-sm text-muted-foreground'>
            <span className='mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground' />
            {t(`rules.${key}`)}
          </li>
        ))}
      </ul>
    </div>
  )
}

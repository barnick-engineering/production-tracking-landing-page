'use client'

import { useTranslations } from 'next-intl'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export function FaqSection() {
  const t = useTranslations('faq')

  return (
    <section id='faq' className='py-20'>
      <div className='container max-w-2xl'>
        <h2 className='mb-8 text-center text-3xl font-bold tracking-tight'>{t('title')}</h2>
        <Accordion type='single' collapsible className='w-full'>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{t(`items.${i}.q`)}</AccordionTrigger>
              <AccordionContent>{t(`items.${i}.a`)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

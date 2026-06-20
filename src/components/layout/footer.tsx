'use client'

import { useTranslations } from 'next-intl'
import { Shirt } from 'lucide-react'
import { AppLinkButton } from '@/components/layout/app-link-button'

export function Footer() {
  const t = useTranslations('footer')
  const brand = useTranslations('brand')

  return (
    <footer className='border-t bg-muted/30'>
      <div className='container py-16'>
        <div className='mx-auto max-w-2xl text-center'>
          <div className='mb-4 flex justify-center'>
            <span className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground'>
              <Shirt className='h-6 w-6' />
            </span>
          </div>
          <h2 className='text-2xl font-bold tracking-tight'>{t('ctaTitle')}</h2>
          <p className='mt-2 text-muted-foreground'>{t('ctaSubtitle')}</p>
          <div className='mt-6 flex justify-center'>
            <AppLinkButton size='lg'>{t('ctaButton')}</AppLinkButton>
          </div>
        </div>
        <p className='mt-12 text-center text-sm text-muted-foreground'>
          {t('copyright')} · {brand('name')}
        </p>
      </div>
    </footer>
  )
}

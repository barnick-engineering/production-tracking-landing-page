'use client'

import { useTranslations } from 'next-intl'
import { Shirt } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { AppLinkButton } from '@/components/layout/app-link-button'
import { LocaleSwitcher } from '@/components/layout/locale-switcher'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import { Button } from '@/components/ui/button'

const anchors = [
  { key: 'process', href: '#process' },
  { key: 'features', href: '#features' },
  { key: 'pricing', href: '#pricing' },
  { key: 'faq', href: '#faq' },
] as const

export function Header() {
  const t = useTranslations('nav')
  const brand = useTranslations('brand')

  return (
    <header className='sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md'>
      <div className='container flex h-16 items-center justify-between gap-4'>
        <Link href='/' className='flex items-center gap-2 font-semibold'>
          <span className='flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground'>
            <Shirt className='h-4 w-4' />
          </span>
          <span className='hidden sm:block'>
            {brand('name')}
            <span className='block text-xs font-normal text-muted-foreground'>
              {brand('tagline')}
            </span>
          </span>
        </Link>

        <nav className='hidden items-center gap-6 md:flex'>
          {anchors.map((a) => (
            <a
              key={a.key}
              href={a.href}
              className='text-sm text-muted-foreground transition-colors hover:text-foreground'
            >
              {t(a.key)}
            </a>
          ))}
        </nav>

        <div className='flex items-center gap-2'>
          <LocaleSwitcher />
          <ThemeToggle />
          <AppLinkButton variant='outline' size='sm' className='hidden sm:inline-flex'>
            {t('demo')}
          </AppLinkButton>
          <AppLinkButton size='sm'>{t('login')}</AppLinkButton>
        </div>
      </div>
    </header>
  )
}

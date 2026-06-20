'use client'

import { useLocale } from 'next-intl'
import { usePathname, useRouter } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function LocaleSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const switchTo = (next: 'bn' | 'en') => {
    router.replace(pathname, { locale: next })
  }

  return (
    <div className='flex rounded-md border p-0.5'>
      {(['bn', 'en'] as const).map((l) => (
        <Button
          key={l}
          variant='ghost'
          size='sm'
          className={cn(
            'h-7 px-2 text-xs font-semibold',
            locale === l && 'bg-primary text-primary-foreground hover:bg-primary/90',
          )}
          onClick={() => switchTo(l)}
        >
          {l.toUpperCase()}
        </Button>
      ))}
    </div>
  )
}

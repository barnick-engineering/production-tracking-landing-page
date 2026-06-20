import { getAppUrl } from '@/lib/app-url'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type AppLinkButtonProps = {
  plan?: string
  variant?: 'default' | 'outline' | 'secondary' | 'ghost'
  size?: 'default' | 'sm' | 'lg'
  className?: string
  children: React.ReactNode
}

export function AppLinkButton({
  plan,
  variant = 'default',
  size = 'default',
  className,
  children,
}: AppLinkButtonProps) {
  return (
    <a
      href={getAppUrl(plan)}
      target='_blank'
      rel='noopener noreferrer'
      className={cn(buttonVariants({ variant, size }), className)}
    >
      {children}
    </a>
  )
}

export function AppLink({ plan, className, children }: Omit<AppLinkButtonProps, 'variant' | 'size'>) {
  return (
    <a
      href={getAppUrl(plan)}
      target='_blank'
      rel='noopener noreferrer'
      className={className}
    >
      {children}
    </a>
  )
}

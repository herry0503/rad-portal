import { type ReactNode } from 'react'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'

type PageShellProps = {
  eyebrow?: string
  title: string
  subtitle?: string
  actions?: ReactNode
  children: ReactNode
}

/** 各子頁共用的外框：頁首工具列、標題區與內容 */
export function PageShell({
  eyebrow,
  title,
  subtitle,
  actions,
  children,
}: PageShellProps) {
  return (
    <>
      <Header>
        <Search />
        <div className='ms-auto flex items-center gap-2'>
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>
      <Main>
        <div className='mb-4 flex flex-wrap items-end justify-between gap-3'>
          <div>
            {eyebrow && (
              <p className='text-sm text-muted-foreground'>{eyebrow}</p>
            )}
            <h1 className='text-2xl font-bold tracking-tight'>{title}</h1>
            {subtitle && (
              <p className='mt-1 text-sm text-muted-foreground'>{subtitle}</p>
            )}
          </div>
          {actions && <div className='flex flex-wrap gap-2'>{actions}</div>}
        </div>
        <div className='space-y-4'>{children}</div>
        <p className='mt-8 border-t pt-4 text-xs text-muted-foreground'>
          概念版：本頁所有姓名與數字皆為虛構，僅供版面討論。
        </p>
      </Main>
    </>
  )
}

type KpiProps = {
  label: string
  value: ReactNode
  unit?: string
  note?: ReactNode
  progress?: number
}

export function Kpi({ label, value, unit, note, progress }: KpiProps) {
  return (
    <div className='rounded-xl border bg-card p-4'>
      <p className='text-sm text-muted-foreground'>{label}</p>
      <p className='mt-1 text-3xl font-bold'>
        {value}
        {unit && <span className='ms-1 text-base font-medium'>{unit}</span>}
      </p>
      {progress !== undefined && (
        <div className='mt-2 h-1.5 rounded-full bg-muted'>
          <div
            className='h-1.5 rounded-full bg-primary'
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
      {note && <p className='mt-1 text-xs text-muted-foreground'>{note}</p>}
    </div>
  )
}

import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { portalModules } from '@/features/shared/modules'
import { PageShell } from '@/features/shared/page-shell'

export function Portal() {
  const ready = portalModules.filter((m) => m.ready).length
  return (
    <PageShell
      eyebrow='萬芳醫院 醫事放射職類'
      title='職類成果儀表板入口'
      subtitle={`彙整醫事放射職類的教學、訓練與研究成果。${ready} 個可用，${portalModules.length - ready} 個建置中。`}
    >
      <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
        {portalModules.map((m) => (
          <Link
            key={m.key}
            to={m.url}
            className={`group flex flex-col gap-3 rounded-xl border p-5 transition-shadow hover:shadow-md ${m.ready ? 'bg-card' : 'border-dashed bg-muted/40'}`}
          >
            <div className='flex items-center justify-between'>
              <span
                className={`flex size-10 items-center justify-center rounded-lg ${m.ready ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
              >
                <m.icon className='size-5' />
              </span>
              <Badge variant={m.ready ? 'default' : 'secondary'}>
                {m.ready ? '概念版' : '建置中'}
              </Badge>
            </div>
            <h2 className='text-base font-semibold'>{m.title}</h2>
            <p className='text-sm leading-relaxed text-muted-foreground'>
              {m.description}
            </p>
            {m.ready && (
              <span className='mt-auto flex items-center gap-1 text-sm font-semibold text-primary'>
                進入儀表板{' '}
                <ArrowRight className='size-4 transition-transform group-hover:translate-x-0.5' />
              </span>
            )}
          </Link>
        ))}
      </div>
    </PageShell>
  )
}

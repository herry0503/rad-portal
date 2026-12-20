import { Construction } from 'lucide-react'
import { portalModules } from '@/features/shared/modules'
import { PageShell } from '@/features/shared/page-shell'

export function ComingSoon({ moduleKey }: { moduleKey: string }) {
  const m = portalModules.find((x) => x.key === moduleKey)
  return (
    <PageShell eyebrow='萬芳醫院 醫事放射職類' title={m?.title ?? '建置中'}>
      <div className='flex flex-col items-center gap-3 rounded-xl border border-dashed bg-muted/40 px-6 py-16 text-center'>
        <Construction className='size-10 text-primary' />
        <h2 className='text-lg font-semibold'>這個子頁還在建置中</h2>
        <p className='max-w-md text-sm text-muted-foreground'>
          預計內容：{m?.description}
        </p>
        <p className='text-sm text-muted-foreground'>
          提供整理好的簡報或 Excel 後，就能依 CCC 頁的方式做成儀表板。
        </p>
      </div>
    </PageShell>
  )
}

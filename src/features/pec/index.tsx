import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Kpi, PageShell } from '@/features/shared/page-shell'
import {
  WORD_MIN,
  chapters,
  kpiSubitems,
  members,
  pecMeta,
  suggestionWords,
  timeline,
  todos,
  type TodoStatus,
} from './data'

const todoStyle: Record<TodoStatus, string> = {
  完成: 'text-emerald-700 dark:text-emerald-400',
  進行中: 'text-primary',
  逾期未完成: 'text-red-700 dark:text-red-400',
  未開始: 'text-muted-foreground',
}

export function PECPage() {
  const done = todos.filter((t) => t.status === '完成').length
  const subOk = kpiSubitems.filter((k) => k.ok).length
  const requiredTypes = new Set(
    members.filter((m) => m.type === '必要委員').map((m) => m.title)
  )
  const requiredPresent = members.filter(
    (m) => m.type === '必要委員' && m.present > 0
  ).length
  const totalPresent = members.reduce((a, m) => a + m.present, 0)
  const passed = chapters.filter((c) => c.pass).length

  return (
    <PageShell
      eyebrow='萬芳醫院 醫事放射職類 · PGY 訓練計畫'
      title='訓練計畫評核委員會（PEC）'
      subtitle={`${pecMeta.year} · 會議日期 ${pecMeta.date} · 資料截至 ${pecMeta.asOf}`}
      actions={<Button>立即同步 Excel</Button>}
    >
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        <Kpi
          label='應辦事項完成'
          value={done}
          unit={`/ ${todos.length} 項`}
          progress={(done / todos.length) * 100}
        />
        <Kpi
          label='CCC + PEC 績效指標'
          value={subOk >= 2 ? '完全達成' : '部分達成'}
          note={`3 項子項完成 ${subOk} 項（需 2 項）`}
        />
        <Kpi
          label='必要委員出席'
          value={requiredPresent}
          unit={`/ ${requiredTypes.size} 類`}
          note={`委員共 ${totalPresent} 位出席`}
        />
        <Kpi
          label='計畫書章節審查通過'
          value={passed}
          unit={`/ ${chapters.length} 章`}
          note={`${chapters.length - passed} 章需修訂`}
        />
      </div>

      <Tabs defaultValue='todo' className='space-y-4'>
        <div className='w-full overflow-x-auto pb-1'>
          <TabsList>
            <TabsTrigger value='todo'>應辦事項</TabsTrigger>
            <TabsTrigger value='kpi'>績效指標</TabsTrigger>
            <TabsTrigger value='members'>委員組成</TabsTrigger>
            <TabsTrigger value='plan'>計畫書查檢</TabsTrigger>
            <TabsTrigger value='timeline'>時程</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value='todo'>
          <Card>
            <CardContent className='overflow-x-auto'>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>階段</TableHead>
                    <TableHead>項目</TableHead>
                    <TableHead>截止日</TableHead>
                    <TableHead>完成日</TableHead>
                    <TableHead>狀態</TableHead>
                    <TableHead>附件</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {todos.map((t) => (
                    <TableRow key={t.item}>
                      <TableCell>{t.stage}</TableCell>
                      <TableCell>{t.item}</TableCell>
                      <TableCell>{t.due}</TableCell>
                      <TableCell>{t.done}</TableCell>
                      <TableCell
                        className={cn('font-semibold', todoStyle[t.status])}
                      >
                        {t.status === '完成' ? '✓ 完成' : t.status}
                      </TableCell>
                      <TableCell>
                        {t.file && (
                          <a href='#' className='underline underline-offset-2'>
                            {t.file}
                          </a>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value='kpi' className='grid gap-4 lg:grid-cols-2'>
          <Card>
            <CardHeader className='flex flex-row items-start justify-between gap-3'>
              <div>
                <CardTitle>落實 PGY 臨床能力訓練：CCC + PEC</CardTitle>
                <CardDescription className='mt-1'>
                  三項完成兩項即算完全達成
                </CardDescription>
              </div>
              <Badge>{subOk >= 2 ? '完全達成' : '部分達成'}</Badge>
            </CardHeader>
            <CardContent className='space-y-2 text-sm'>
              {kpiSubitems.map((k) => (
                <p key={k.text} className='flex gap-2'>
                  <span
                    className={
                      k.ok
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-red-700 dark:text-red-400'
                    }
                  >
                    {k.ok ? '✓' : '△'}
                  </span>
                  {k.text}
                </p>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>實質審查：質性建議字數</CardTitle>
              <CardDescription>
                至少 5 項，每項需大於 {WORD_MIN} 字（虛線）
              </CardDescription>
            </CardHeader>
            <CardContent className='space-y-2'>
              {suggestionWords.map((n, i) => (
                <div key={i} className='flex items-center gap-3 text-sm'>
                  <span className='w-14 text-muted-foreground'>
                    建議 {i + 1}
                  </span>
                  <div className='relative h-4 flex-1 rounded bg-muted'>
                    <div
                      className={cn(
                        'h-4 rounded',
                        n > WORD_MIN ? 'bg-primary' : 'bg-red-700'
                      )}
                      style={{ width: `${Math.min((n / 120) * 100, 100)}%` }}
                    />
                    <span
                      className='absolute -inset-y-1 border-l-2 border-dashed border-foreground'
                      style={{ left: `${(WORD_MIN / 120) * 100}%` }}
                    />
                  </div>
                  <span className='w-12 text-right font-semibold'>{n} 字</span>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className='flex flex-row items-start justify-between gap-3'>
              <CardTitle>教學型醫事人員</CardTitle>
              <Badge variant='secondary'>不強制</Badge>
            </CardHeader>
            <CardContent className='text-sm text-muted-foreground'>
              目標 1 位且具部定或臨床教職。目前 0
              位，教學部已同意本項不強制達成。
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value='members'>
          <Card>
            <CardContent className='overflow-x-auto'>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>身分類別</TableHead>
                    <TableHead>職稱</TableHead>
                    <TableHead>人數</TableHead>
                    <TableHead>出席</TableHead>
                    <TableHead>PEC 認證</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {members.map((m) => (
                    <TableRow key={m.title}>
                      <TableCell className='font-medium'>{m.type}</TableCell>
                      <TableCell>{m.title}</TableCell>
                      <TableCell>{m.n}</TableCell>
                      <TableCell
                        className={
                          m.present < m.n
                            ? 'text-red-700 dark:text-red-400'
                            : 'text-emerald-700 dark:text-emerald-400'
                        }
                      >
                        {m.present} / {m.n}
                      </TableCell>
                      <TableCell>{m.cert}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value='plan'>
          <Card>
            <CardContent className='overflow-x-auto'>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>章</TableHead>
                    <TableHead>章節</TableHead>
                    <TableHead>審查結果</TableHead>
                    <TableHead>委員質性建議</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {chapters.map((c) => (
                    <TableRow key={c.no}>
                      <TableCell>{c.no}</TableCell>
                      <TableCell>{c.name}</TableCell>
                      <TableCell
                        className={cn(
                          'font-semibold',
                          c.pass
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-red-700 dark:text-red-400'
                        )}
                      >
                        {c.pass ? '通過' : '需修訂'}
                      </TableCell>
                      <TableCell className='whitespace-normal text-muted-foreground'>
                        {c.note}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent
          value='timeline'
          className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'
        >
          {timeline.map((s) => (
            <Card key={s.title} className='border-t-4 border-t-primary'>
              <CardHeader>
                <CardDescription className='font-semibold text-primary'>
                  {s.when}
                </CardDescription>
                <CardTitle>{s.title}</CardTitle>
              </CardHeader>
              <CardContent className='text-sm leading-relaxed text-muted-foreground'>
                {s.text}
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </PageShell>
  )
}

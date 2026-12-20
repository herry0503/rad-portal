import { useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { cn } from '@/lib/utils'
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
  WASTE_THRESHOLD,
  discussion,
  levelScore,
  meeting,
  opaMonths,
  rotationOrder,
  stationSpans,
  trainees,
  wasteMonths,
  type RotationStatus,
} from './data'

const statusStyle: Record<RotationStatus, string> = {
  完成: 'text-emerald-700 dark:text-emerald-400',
  進行中: 'text-primary font-medium',
  未完成: 'text-red-700 dark:text-red-400',
  未進行: 'text-muted-foreground',
  '': '',
}
const statusLabel: Record<RotationStatus, string> = {
  完成: '✓ 完成',
  進行中: '進行中',
  未完成: '△ 未完成',
  未進行: '— 未進行',
  '': '',
}

export function CCCPage() {
  const [sel, setSel] = useState(2)
  const cur = trainees[sel]

  const dist = useMemo(() => {
    const counts: Record<string, number> = Object.fromEntries(
      Object.keys(levelScore).map((k) => [k, 0])
    )
    trainees.forEach((t) =>
      [...t.epa1.opa, ...t.epa2.opa].forEach((lv) => {
        if (lv in counts) counts[lv]++
      })
    )
    return Object.entries(counts).map(([level, n]) => ({
      level: level.replace('Level ', 'L'),
      n,
    }))
  }, [])
  const rated = dist.reduce((a, d) => a + d.n, 0)

  const osceTop = useMemo(() => {
    const c = new Map<string, number>()
    trainees.forEach((t) =>
      t.osce.forEach((o) => c.set(o, (c.get(o) ?? 0) + 1))
    )
    return [...c.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5)
  }, [])

  const authorizedBoth = trainees.filter((t) => t.epa1.ok && t.epa2.ok).length
  const latestWaste = trainees
    .filter((t) => t.waste[t.waste.length - 1] > 0)
    .map((t) => t.waste[t.waste.length - 1])
  const avgWaste = latestWaste.reduce((a, b) => a + b, 0) / latestWaste.length

  const opaData = opaMonths.map((m, i) => ({
    m,
    OPA1: cur.opa[0][i],
    OPA2: cur.opa[1][i],
    OPA3: cur.opa[2][i],
  }))
  const wasteData = wasteMonths.map((m, i) => ({ m, v: cur.waste[i] }))

  return (
    <PageShell
      eyebrow='萬芳醫院 醫事放射職類 · 影像醫學部'
      title='臨床能力評核與授權委員會（CCC）'
      subtitle={`${meeting.name} · ${meeting.date} · 評核區間 ${meeting.period} · 資料截至 ${meeting.asOf}`}
      actions={
        <>
          <Button variant='outline' onClick={() => window.print()}>
            列印／存 PDF
          </Button>
          <Button>立即同步 Excel</Button>
        </>
      }
    >
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        <Kpi
          label='受評學員'
          value={trainees.length}
          unit='人'
          note='PGY2 2 · PGY1 2 · 其他 1'
        />
        <Kpi
          label='兩項 EPA 皆已授權'
          value={authorizedBoth}
          unit={`/ ${trainees.length} 人`}
          progress={(authorizedBoth / trainees.length) * 100}
        />
        <Kpi
          label='5 月平均 X 光廢片率'
          value={avgWaste.toFixed(1)}
          unit='%'
          note={
            <span
              className={
                avgWaste > WASTE_THRESHOLD
                  ? 'text-red-700 dark:text-red-400'
                  : ''
              }
            >
              {avgWaste > WASTE_THRESHOLD ? '高於' : '低於'} {WASTE_THRESHOLD}%
              閾值
            </span>
          }
        />
        <Kpi
          label='待委員討論'
          value={discussion.length}
          unit='案'
          note={`輔導中學員 ${trainees.filter((t) => t.coaching.length).length} 人`}
        />
      </div>

      <Tabs defaultValue='overview' className='space-y-4'>
        <div className='w-full overflow-x-auto pb-1'>
          <TabsList>
            <TabsTrigger value='overview'>總覽</TabsTrigger>
            <TabsTrigger value='trainee'>學員個別檢視</TabsTrigger>
            <TabsTrigger value='rotation'>輪訓進度</TabsTrigger>
            <TabsTrigger value='auth'>授權結果</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value='overview' className='grid gap-4 lg:grid-cols-2'>
          <Card>
            <CardHeader>
              <CardTitle>EPA 信賴等級分布</CardTitle>
              <CardDescription>本次授權評核，受評 {rated} 項次</CardDescription>
            </CardHeader>
            <CardContent className='h-64'>
              <ResponsiveContainer width='100%' height='100%'>
                <BarChart data={dist}>
                  <CartesianGrid vertical={false} strokeDasharray='3 3' />
                  <XAxis dataKey='level' fontSize={12} />
                  <YAxis allowDecimals={false} fontSize={12} width={28} />
                  <Tooltip />
                  <Bar dataKey='n' name='項次' radius={[4, 4, 0, 0]}>
                    {dist.map((d) => (
                      <Cell
                        key={d.level}
                        fill={
                          d.level === 'L4' || d.level === 'L5'
                            ? 'var(--chart-1)'
                            : 'var(--chart-2)'
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>OSCE 最常見待加強項目</CardTitle>
              <CardDescription>
                115/01/24 測驗 · {trainees.length} 位學員彙整
              </CardDescription>
            </CardHeader>
            <CardContent className='divide-y'>
              {osceTop.map(([t, n]) => (
                <div
                  key={t}
                  className='flex justify-between gap-3 py-2.5 text-sm'
                >
                  <span>{t}</span>
                  <span className='font-semibold text-primary'>{n} 人</span>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>會議資訊</CardTitle>
            </CardHeader>
            <CardContent className='grid grid-cols-[6rem_1fr] gap-x-3 gap-y-2 text-sm'>
              <span className='text-muted-foreground'>外部委員</span>
              <span>{meeting.external}</span>
              <span className='text-muted-foreground'>內部委員</span>
              <span>{meeting.internal}</span>
              <span className='text-muted-foreground'>列席</span>
              <span>{meeting.observer}</span>
              <span className='text-muted-foreground'>議程</span>
              <span>{meeting.agenda}</span>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>共同討論議題</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className='list-decimal space-y-2 ps-5 text-sm leading-relaxed'>
                {discussion.map((d) => (
                  <li key={d.who}>
                    <b>{d.who}</b>：{d.text}
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value='trainee' className='space-y-4'>
          <div className='flex flex-wrap gap-2'>
            {trainees.map((t, i) => (
              <Button
                key={t.id}
                variant={i === sel ? 'default' : 'outline'}
                className='rounded-full'
                onClick={() => setSel(i)}
              >
                {t.name} · {t.stage}
              </Button>
            ))}
          </div>
          <Card>
            <CardContent className='flex flex-wrap gap-x-10 gap-y-3 text-sm'>
              {[
                ['學員', cur.name],
                ['階段 / 受評次數', `${cur.stage} · ${cur.times}`],
                ['訓練期程', cur.period],
                ['指導老師', cur.mentor],
                ['備註', cur.note],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className='text-xs text-muted-foreground'>{k}</p>
                  <p className='font-medium'>{v}</p>
                </div>
              ))}
            </CardContent>
          </Card>
          <div className='grid gap-4 lg:grid-cols-2'>
            <Card>
              <CardHeader>
                <CardTitle>EPA 信賴等級逐月趨勢</CardTitle>
                <CardDescription>
                  7 = Level 4（虛線，PGY 要求），4 = Level 3a
                </CardDescription>
              </CardHeader>
              <CardContent className='h-64'>
                <ResponsiveContainer width='100%' height='100%'>
                  <LineChart data={opaData}>
                    <CartesianGrid strokeDasharray='3 3' />
                    <XAxis dataKey='m' fontSize={12} />
                    <YAxis
                      domain={[1, 8]}
                      ticks={[1, 2, 4, 6, 7, 8]}
                      fontSize={12}
                      width={28}
                    />
                    <Tooltip />
                    <Legend />
                    <ReferenceLine
                      y={7}
                      stroke='var(--primary)'
                      strokeDasharray='4 4'
                    />
                    <Line
                      dataKey='OPA1'
                      name='OPA1 檢查前準備'
                      stroke='var(--chart-1)'
                      strokeWidth={2.5}
                    />
                    <Line
                      dataKey='OPA2'
                      name='OPA2 執行造影'
                      stroke='var(--chart-3)'
                      strokeWidth={2.5}
                    />
                    <Line
                      dataKey='OPA3'
                      name='OPA3 檢查後處置'
                      stroke='var(--chart-4)'
                      strokeWidth={2.5}
                      strokeDasharray='6 3'
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>X 光廢片率</CardTitle>
                <CardDescription>
                  虛線為 {WASTE_THRESHOLD}% 閾值，紅色為高於閾值的月份
                </CardDescription>
              </CardHeader>
              <CardContent className='h-64'>
                <ResponsiveContainer width='100%' height='100%'>
                  <BarChart data={wasteData}>
                    <CartesianGrid vertical={false} strokeDasharray='3 3' />
                    <XAxis dataKey='m' fontSize={12} />
                    <YAxis
                      unit='%'
                      ticks={[0, 1, 2, 3, 4]}
                      domain={[0, 4]}
                      fontSize={12}
                      width={36}
                    />
                    <Tooltip formatter={(v) => `${v}%`} />
                    <ReferenceLine
                      y={WASTE_THRESHOLD}
                      stroke='currentColor'
                      strokeDasharray='4 4'
                    />
                    <Bar dataKey='v' name='廢片率' radius={[4, 4, 0, 0]}>
                      {wasteData.map((d) => (
                        <Cell
                          key={d.m}
                          fill={
                            d.v > WASTE_THRESHOLD ? '#B42318' : 'var(--chart-3)'
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>核心課程輪訓甘特圖</CardTitle>
              <CardDescription>
                淺色為訓練規劃，深色為已執行（共 24 個月）
              </CardDescription>
            </CardHeader>
            <CardContent className='overflow-x-auto'>
              <div className='min-w-[720px] space-y-1.5'>
                {stationSpans.map((s) => (
                  <div key={s.name} className='flex items-center gap-3'>
                    <span className='w-32 shrink-0 text-sm text-muted-foreground'>
                      {s.name}
                    </span>
                    <div
                      className='grid flex-1 gap-0.5'
                      style={{
                        gridTemplateColumns: 'repeat(24, minmax(0, 1fr))',
                      }}
                    >
                      {Array.from({ length: 24 }, (_, m) => (
                        <span
                          key={m}
                          className={cn(
                            'h-4 rounded-sm',
                            m >= s.start && m < s.start + s.months
                              ? m < cur.monthsDone
                                ? 'bg-primary'
                                : 'bg-primary/25'
                              : 'bg-muted'
                          )}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <div className='grid gap-4 lg:grid-cols-2'>
            <Card>
              <CardHeader>
                <CardTitle>OSCE 待加強項目</CardTitle>
              </CardHeader>
              <CardContent className='divide-y text-sm'>
                {cur.osce.map((o) => (
                  <p key={o} className='py-2'>
                    {o}
                  </p>
                ))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>輔導紀錄</CardTitle>
              </CardHeader>
              <CardContent className='divide-y text-sm'>
                {cur.coaching.length === 0 && (
                  <p className='text-muted-foreground'>本評核區間無輔導紀錄</p>
                )}
                {cur.coaching.map((c) => (
                  <div key={c.date} className='flex gap-3 py-2 leading-relaxed'>
                    <span className='shrink-0 font-semibold text-primary'>
                      {c.date}
                    </span>
                    <span>{c.text}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value='rotation'>
          <Card>
            <CardContent className='overflow-x-auto'>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>學員</TableHead>
                    <TableHead>階段</TableHead>
                    {rotationOrder.map((r) => (
                      <TableHead key={r}>{r}</TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {trainees.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell className='font-medium'>{t.name}</TableCell>
                      <TableCell>{t.stage}</TableCell>
                      {t.rotation.map((s, i) => (
                        <TableCell key={i} className={statusStyle[s]}>
                          {statusLabel[s]}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value='auth' className='space-y-2'>
          <p className='text-sm text-muted-foreground'>
            EPA1 電腦斷層造影檢查 · EPA2 一般診斷攝影檢查。PGY
            訓練計畫要求兩項皆達 Level 4。
          </p>
          <Card>
            <CardContent className='overflow-x-auto'>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>學員</TableHead>
                    <TableHead>階段</TableHead>
                    <TableHead>EPA1 OPA1</TableHead>
                    <TableHead>OPA2</TableHead>
                    <TableHead>OPA3</TableHead>
                    <TableHead>EPA1 授權</TableHead>
                    <TableHead>EPA2 OPA1</TableHead>
                    <TableHead>OPA2</TableHead>
                    <TableHead>OPA3</TableHead>
                    <TableHead>EPA2 授權</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {trainees.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell className='font-medium'>{t.name}</TableCell>
                      <TableCell>{t.stage}</TableCell>
                      {[t.epa1, t.epa2].map((e, j) => [
                        ...e.opa.map((o, k) => (
                          <TableCell key={`${j}${k}`}>{o}</TableCell>
                        )),
                        <TableCell
                          key={`${j}s`}
                          className={cn(
                            'font-semibold',
                            e.ok
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-red-700 dark:text-red-400'
                          )}
                        >
                          {e.status}
                        </TableCell>,
                      ])}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </PageShell>
  )
}

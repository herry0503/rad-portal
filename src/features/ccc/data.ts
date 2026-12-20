/**
 * CCC 概念版資料（虛構）。欄位對應 CCC彙整資料_範本.xlsx 的分頁，
 * 之後由同步程式從 Excel 產生，不再手寫。
 */

/** 信賴等級 → 分數（1–8），對應簡報的換算表 */
export const levelScore: Record<string, number> = {
  'Level 1': 1,
  'Level 2a': 2,
  'Level 2b': 3,
  'Level 3a': 4,
  'Level 3b': 5,
  'Level 3c': 6,
  'Level 4': 7,
  'Level 5': 8,
}

export const meeting = {
  name: '115 年第一次會議',
  date: '115/06/17',
  period: '114/12 – 115/05',
  asOf: '115/06/10',
  external: '1 位（他院教學負責人）',
  internal: '8 位（計畫主持人、教學負責人、臨床教師 6 位）',
  observer: '1 位（核子醫學科教學負責人）',
  agenda: '教學負責人說明 → 共同討論與決議 → 臨時動議',
}

export const stations = [
  { name: '一般診斷', months: 9 },
  { name: '電腦斷層', months: 4 },
  { name: '儀器品保', months: 1 },
  { name: '超音波', months: 2 },
  { name: '特殊攝影／介入', months: 2 },
  { name: '血管攝影', months: 2 },
  { name: '磁振造影', months: 2 },
  { name: '選訓', months: 1 },
  { name: '非進用單位', months: 1 },
]

export type RotationStatus = '完成' | '進行中' | '未完成' | '未進行' | ''

export type Trainee = {
  id: string
  name: string
  stage: 'PGY1' | 'PGY2' | '其他'
  times: string
  period: string
  mentor: string
  note: string
  /** 已執行的訓練月數（甘特圖） */
  monthsDone: number
  /** 逐月 OPA1–3 信賴等級分數（12 月 – 5 月） */
  opa: [number[], number[], number[]]
  /** 逐月 X 光廢片率 %（11 月 – 5 月） */
  waste: number[]
  osce: string[]
  coaching: { date: string; text: string }[]
  /** 輪訓進度，依 rotationOrder 欄位順序 */
  rotation: RotationStatus[]
  epa1: { opa: string[]; status: string; ok: boolean }
  epa2: { opa: string[]; status: string; ok: boolean }
}

export const rotationOrder = [
  '一般診斷',
  '選訓',
  '特殊攝影／介入',
  '血管攝影',
  '超音波',
  '電腦斷層',
  '磁振造影',
  '儀器品保',
  '非進用單位',
]

const L4 = ['Level 4', 'Level 4', 'Level 4']

export const trainees: Trainee[] = [
  {
    id: 'S001',
    name: '林○晴',
    stage: 'PGY2',
    times: '第四次',
    period: '113/04 – 115/03',
    mentor: '臨床教師 A',
    note: '已完訓',
    monthsDone: 24,
    opa: [
      [7, 7, 7, 7, 7, 7],
      [7, 7, 7, 7, 7, 7],
      [7, 7, 7, 7, 7, 7],
    ],
    waste: [0.9, 0.8, 0.7, 0.8, 0.6, 0.7, 0.6],
    osce: ['調整適合照野'],
    coaching: [],
    rotation: [
      '完成',
      '完成',
      '完成',
      '完成',
      '完成',
      '完成',
      '完成',
      '完成',
      '完成',
    ],
    epa1: { opa: L4, status: '已授權', ok: true },
    epa2: { opa: L4, status: '已授權', ok: true },
  },
  {
    id: 'S002',
    name: '張○宇',
    stage: 'PGY2',
    times: '第三次',
    period: '113/12 – 115/08',
    mentor: '臨床教師 B',
    note: '外院代訓 3 個月',
    monthsDone: 18,
    opa: [
      [6, 6, 7, 7, 7, 7],
      [6, 7, 7, 7, 7, 7],
      [6, 6, 6, 7, 7, 7],
    ],
    waste: [1.2, 1.1, 1.0, 0.9, 0.9, 0.8, 0.8],
    osce: ['檢查前向病人說明檢查目的與流程'],
    coaching: [],
    rotation: [
      '進行中',
      '未進行',
      '完成',
      '完成',
      '未完成',
      '完成',
      '完成',
      '完成',
      '未進行',
    ],
    epa1: { opa: L4, status: '已授權', ok: true },
    epa2: { opa: L4, status: '已授權', ok: true },
  },
  {
    id: 'S003',
    name: '黃○婷',
    stage: 'PGY1',
    times: '第二次',
    period: '114/11 – 116/10',
    mentor: '臨床教師 C',
    note: '輔導中',
    monthsDone: 7,
    opa: [
      [6, 3, 3, 6, 5, 5],
      [4, 3, 3, 6, 5, 5],
      [3, 2, 2, 7, 4, 5],
    ],
    waste: [3.2, 3.5, 2.7, 2.9, 2.5, 1.6, 1.5],
    osce: [
      '確認照射範圍內異物已移除',
      '影像上傳前檢查（灰階調整）',
      '檢查前詢問育齡女性是否懷孕',
      '檢查前移除部位金屬物品',
    ],
    coaching: [
      {
        date: '114/12/11',
        text: '學習成效評估：工作排序與時間分配溝通後明顯改善。',
      },
      {
        date: '115/01/21',
        text: '學習成效評估會議：請學員提出具體改善措施，以達 Level 4。',
      },
      { date: '115/03/17', text: '改善醫病溝通與冗餘動作，流程優化。' },
      {
        date: '115/04/08',
        text: '廢片率降至 1.6%，影像後處理仍需加強，教師將準備課程。',
      },
    ],
    rotation: ['進行中', '', '', '', '', '', '', '', ''],
    epa1: { opa: ['—', '—', '—'], status: '尚未受訓', ok: false },
    epa2: {
      opa: ['Level 3b', 'Level 3b', 'Level 3b'],
      status: '未授權',
      ok: false,
    },
  },
  {
    id: 'S004',
    name: '吳○哲',
    stage: 'PGY1',
    times: '初次受評',
    period: '114/12 – 116/11',
    mentor: '臨床教師 D',
    note: '新進人員',
    monthsDone: 6,
    opa: [
      [5, 6, 7, 7, 7, 7],
      [5, 6, 7, 7, 7, 7],
      [4, 6, 6, 7, 7, 7],
    ],
    waste: [3.4, 3.9, 3.1, 2.3, 1.8, 2.1, 2.1],
    osce: ['影像上傳前檢查（灰階調整）'],
    coaching: [
      {
        date: '115/03/20',
        text: '夜班後狀況增加，不懂得求助，安排學長姐陪同。',
      },
    ],
    rotation: ['進行中', '', '', '', '', '進行中', '', '', ''],
    epa1: { opa: L4, status: '115/03/28 授權', ok: true },
    epa2: { opa: L4, status: '115/03/28 授權', ok: true },
  },
  {
    id: 'S005',
    name: '許○安',
    stage: '其他',
    times: '初次受評',
    period: '115/01 – 115/03',
    mentor: '教學負責人',
    note: '已結訓，PGY 資格剩 3 個月',
    monthsDone: 3,
    opa: [
      [4, 4, 4, 4, 4, 4],
      [4, 4, 4, 4, 4, 4],
      [5, 5, 6, 6, 6, 6],
    ],
    waste: [0, 0, 1.4, 1.2, 1.3, 1.1, 1.0],
    osce: [
      '影像上傳前檢查（灰階調整）',
      '曝射前大聲告知',
      '檢查前詢問育齡女性是否懷孕',
    ],
    coaching: [],
    rotation: [
      '未完成',
      '未進行',
      '未進行',
      '未進行',
      '未進行',
      '未完成',
      '未進行',
      '未進行',
      '未進行',
    ],
    epa1: {
      opa: ['Level 3a', 'Level 3a', 'Level 3c'],
      status: '未授權・暫停訓練',
      ok: false,
    },
    epa2: { opa: L4, status: '115/02/27 授權', ok: true },
  },
]

export const discussion = [
  {
    who: '黃○婷',
    text: '更換檢查室即出現適應問題，常規攝影已受訓 7 個月，下一階段訓練如何規劃？',
  },
  {
    who: '吳○哲',
    text: '教師評分良好但廢片率仍偏高，夜班後電腦斷層錯誤率高，如何協助？',
  },
  {
    who: '許○安',
    text: '已結束 PGY 訓練期，電腦斷層尚未能獨立操作，如何加強？',
  },
]

export const opaMonths = ['12月', '1月', '2月', '3月', '4月', '5月']
export const wasteMonths = ['11月', '12月', '1月', '2月', '3月', '4月', '5月']
export const WASTE_THRESHOLD = 1

/** 每個站別在 24 個月中的起始月份（依規劃順序累加） */
export const stationSpans = stations.reduce<
  { name: string; months: number; start: number }[]
>(
  (acc, s) => [
    ...acc,
    {
      ...s,
      start: acc.length
        ? acc[acc.length - 1].start + acc[acc.length - 1].months
        : 0,
    },
  ],
  []
)

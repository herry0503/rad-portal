import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  Link2,
  MonitorPlay,
  Route as RouteIcon,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react'

export type PortalModule = {
  key: string
  title: string
  short: string
  url: string
  icon: LucideIcon
  ready: boolean
  description: string
}

/** 入口的 8 個子頁。新增子頁時在這裡加一筆，側欄與入口卡片會自動出現。 */
export const portalModules: PortalModule[] = [
  {
    key: 'ccc',
    title: '臨床能力評核與授權委員會（CCC）',
    short: 'CCC',
    url: '/ccc',
    icon: BarChart3,
    ready: true,
    description:
      '影像醫學部 PGY 學員的輪訓進度、EPA 信賴等級、X 光廢片率、OSCE 待加強項目、輔導紀錄與授權結果。',
  },
  {
    key: 'pec',
    title: '訓練計畫評核委員會（PEC）',
    short: 'PEC',
    url: '/pec',
    icon: ClipboardCheck,
    ready: true,
    description:
      '年度應辦事項、教學績效指標達成、委員組成、計畫書章節查檢與工作時程。',
  },
  {
    key: 'pgy',
    title: 'PGY 教學成效',
    short: 'PGY 教學成效',
    url: '/pgy',
    icon: GraduationCap,
    ready: false,
    description: 'mini-CEX、DOPS、學前學後測驗與學習成效考核。',
  },
  {
    key: 'rotation',
    title: '核心課程輪訓進度',
    short: '輪訓進度',
    url: '/rotation',
    icon: RouteIcon,
    ready: false,
    description: '各儀器站別的訓練規劃與執行進度（目前併入 CCC 頁）。',
  },
  {
    key: 'osce',
    title: 'OSCE 技能測驗',
    short: 'OSCE',
    url: '/osce',
    icon: Stethoscope,
    ready: false,
    description: '各站得分、待加強項目與逐年精進。',
  },
  {
    key: 'simulation',
    title: '模擬教育訓練',
    short: '模擬教育訓練',
    url: '/simulation',
    icon: MonitorPlay,
    ready: false,
    description: '模擬病人與 AI 互動式衛教的訓練紀錄與回饋。',
  },
  {
    key: 'research',
    title: '學術研究與發表',
    short: '學術研究',
    url: '/research',
    icon: BookOpen,
    ready: false,
    description: '論文、壁報與口頭發表、研究計畫的歷年統計。',
  },
  {
    key: 'links',
    title: '常用連結與表單',
    short: '常用連結',
    url: '/links',
    icon: Link2,
    ready: false,
    description: '評核表單、雲端資料夾與教學資源的快速入口。',
  },
]

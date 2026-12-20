/** PEC 概念版資料（虛構）。項目依 113 學年教學部 PEC 執行規劃；欄位對應 PEC彙整資料_範本.xlsx。 */

export const pecMeta = {
  year: '114 學年',
  date: '115/03/20',
  asOf: '115/06/10',
}

export type TodoStatus = '完成' | '進行中' | '逾期未完成' | '未開始'

export const todos: {
  stage: string
  item: string
  due: string
  done: string
  status: TodoStatus
  file?: string
}[] = [
  {
    stage: '會前',
    item: '確定會議時間、地點與委員名單',
    due: '115/02/28',
    done: '115/02/20',
    status: '完成',
    file: '委員名單',
  },
  {
    stage: '會前',
    item: '邀約委員並提供會前資料',
    due: '115/03/06',
    done: '115/03/05',
    status: '完成',
    file: '寄送紀錄',
  },
  {
    stage: '會前',
    item: '製作 PEC 會議簡報',
    due: '115/03/13',
    done: '115/03/12',
    status: '完成',
    file: '簡報',
  },
  {
    stage: '會議',
    item: '召開 PEC 會議',
    due: '115/03/31',
    done: '115/03/20',
    status: '完成',
  },
  {
    stage: '會後',
    item: '會議紀錄',
    due: '115/04/30',
    done: '115/04/02',
    status: '完成',
    file: '紀錄',
  },
  {
    stage: '會後',
    item: '修訂完成之計畫書',
    due: '115/04/30',
    done: '115/04/25',
    status: '完成',
    file: '計畫書',
  },
  {
    stage: '會後',
    item: '計畫書修訂前後對照表',
    due: '115/04/30',
    done: '115/04/25',
    status: '完成',
    file: '對照表',
  },
  {
    stage: '會後',
    item: '訓練計畫查檢表',
    due: '115/04/30',
    done: '115/04/28',
    status: '完成',
    file: '查檢表',
  },
  {
    stage: '會後',
    item: '年度訓練計畫評核報告（APE）',
    due: '115/04/30',
    done: '—',
    status: '逾期未完成',
  },
  {
    stage: '系統',
    item: 'PEC 會議建檔於 E-P2.0',
    due: '115/05/15',
    done: '—',
    status: '進行中',
  },
]

export const kpiSubitems = [
  { text: 'CCC 內部委員完成認證（8 / 8 位）', ok: true },
  { text: '制定學員個別訓練計畫 ILP（4 / 4 位 PGY）', ok: true },
  { text: '落實訓練計畫書實質審查：質性建議 4 / 5 項達 50 字', ok: false },
]

/** 實質審查：每項質性建議的字數，需 > 50 字 */
export const suggestionWords = [86, 72, 64, 58, 41]
export const WORD_MIN = 50

export const members = [
  { type: '必要委員', title: '計畫主持人', n: 1, present: 1, cert: '已認證' },
  { type: '必要委員', title: '教學負責人', n: 1, present: 1, cert: '已認證' },
  { type: '必要委員', title: '臨床教師', n: 3, present: 3, cert: '非必要' },
  { type: '必要委員', title: '學員代表', n: 1, present: 1, cert: '非必要' },
  { type: '其他委員', title: '其他職類代表', n: 1, present: 1, cert: '非必要' },
  {
    type: '教學部',
    title: '教學部主任、教學型醫事人員',
    n: 2,
    present: 1,
    cert: '非必要',
  },
  {
    type: '外部委員',
    title: '他院教學負責人',
    n: 1,
    present: 1,
    cert: '非必要',
  },
]

export const chapters: {
  no: string
  name: string
  pass: boolean
  note?: string
}[] = [
  { no: '一', name: '訓練目標', pass: true },
  { no: '二', name: '教學師資', pass: true },
  { no: '三', name: '教學資源', pass: true },
  { no: '四', name: '教學環境', pass: true },
  {
    no: '五',
    name: '訓練課程',
    pass: false,
    note: '[委員建議範例] 模擬訓練課程與跨領域團隊合作照護訓練的訓練時間與評核方式未寫明。',
  },
  {
    no: '六',
    name: '考評機制與反映管道',
    pass: false,
    note: '[委員建議範例] 能力為本的評量藍圖未對應各 EPA 與評量工具。',
  },
  { no: '七', name: '輔導與補強機制', pass: true },
  { no: '八', name: '附件', pass: true },
  { no: '九', name: '計畫書修訂紀錄表', pass: true },
]

export const timeline = [
  {
    when: '1 – 2 月',
    title: '修訂計畫書',
    text: '依訓練課程指引、上學年 PEC 建議與執行狀況修訂，填計畫查檢表與對照表。',
  },
  {
    when: '3 月底前',
    title: '召開 PEC 會議',
    text: '確定時間地點與委員，會前提供計畫書、對照表、查檢表與簡報。',
  },
  {
    when: '會後',
    title: '繳交教學部',
    text: '會議紀錄、簡報、修訂計畫書、對照表、查檢表、APE 報告。',
  },
  {
    when: '4 月',
    title: '線上系統修改',
    text: '配合衛福部於線上系統修改計畫；新版計畫書 115/01/01 起執行。',
  },
]

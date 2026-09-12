export interface WordNode {
  id: string; word: string; language: string; meaning: string
  family: string; era?: string; x?: number; y?: number
}
export interface WordLink {
  source: string; target: string
  type: 'cognate' | 'derived' | 'borrowed' | 'reconstructed'
  description?: string
}
export interface CognateSet {
  root: string; meaning: string
  languages: Record<string, string>
  period: string; family: string
}
export interface LanguageFamily {
  id: string; name: string; color: string; languages: string[]; era: string
}

/** 语义演变类型 */
export type DriftType =
  | 'stable'       // 语义稳定
  | 'broadening'   // 语义扩大
  | 'narrowing'    // 语义缩小
  | 'shift'        // 语义转移
  | 'metaphor'     // 隐喻延伸
  | 'pejoration'   // 语义贬降
  | 'amelioration' // 语义扬升

/** 漂移强度：1 基本保留 / 2 明显偏移 / 3 完全分化 */
export type DriftDegree = 1 | 2 | 3

/** 单个语言中从原词根分化出的义项 */
export interface DriftSense {
  language: string
  word: string
  sense: string
  type: DriftType
  degree: DriftDegree
  note?: string
}

/** 同一词根在多语言中的语义漂移条目 */
export interface DriftEntry {
  id: string
  root: string
  protoLanguage: string
  protoMeaning: string
  family: string
  period: string
  senses: DriftSense[]
}

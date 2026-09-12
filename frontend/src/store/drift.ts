import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { DRIFT_ENTRIES, DRIFT_TYPES, DRIFT_TYPE_MAP } from '../mock/drift'
import { LANGUAGE_FAMILIES } from '../mock/data'
import type { DriftEntry, DriftType, DriftDegree, DriftSense } from '../types'

export { DRIFT_ENTRIES, DRIFT_TYPES, DRIFT_TYPE_MAP, LANGUAGE_FAMILIES }

export type DegreeFilter = 'all' | DriftDegree

export function divergenceOf(entry: DriftEntry): DriftDegree {
  const max = Math.max(...entry.senses.map(s => s.degree))
  return max as DriftDegree
}

export function divergenceLabel(d: DriftDegree) {
  return d === 3 ? '高度分化' : d === 2 ? '中度漂移' : '基本保留'
}

export function divergenceColor(d: DriftDegree) {
  return d === 3 ? '#ef4444' : d === 2 ? '#f59e0b' : '#22c55e'
}

export const useDriftStore = defineStore('drift', () => {
  const searchQuery = ref('')
  const selectedFamily = ref('all')
  const selectedLanguage = ref('all')
  const selectedType = ref<'all' | DriftType>('all')
  const selectedDegree = ref<DegreeFilter>('all')

  /** 当前语系下可供选择的语言 */
  const languageOptions = computed(() => {
    const langs = new Set<string>()
    DRIFT_ENTRIES
      .filter(e => selectedFamily.value === 'all' || e.family === selectedFamily.value)
      .forEach(e => e.senses.forEach(s => langs.add(s.language)))
    return Array.from(langs)
  })

  // 切换语系后，若已选语言不在新范围内则重置
  watch(selectedFamily, () => {
    if (selectedLanguage.value !== 'all' && !languageOptions.value.includes(selectedLanguage.value)) {
      selectedLanguage.value = 'all'
    }
  })

  /** 经过全部筛选条件后、每个词根实际命中的义项 */
  const filteredEntries = computed(() => {
    const q = searchQuery.value.trim().toLowerCase()
    return DRIFT_ENTRIES
      .filter(e => selectedFamily.value === 'all' || e.family === selectedFamily.value)
      .map(e => {
        const senses = e.senses.filter((s: DriftSense) =>
          (selectedLanguage.value === 'all' || s.language === selectedLanguage.value) &&
          (selectedType.value === 'all' || s.type === selectedType.value) &&
          (selectedDegree.value === 'all' || s.degree === selectedDegree.value) &&
          (!q ||
            e.root.toLowerCase().includes(q) ||
            e.protoMeaning.toLowerCase().includes(q) ||
            s.language.toLowerCase().includes(q) ||
            s.word.toLowerCase().includes(q) ||
            s.sense.toLowerCase().includes(q) ||
            (s.note ?? '').toLowerCase().includes(q))
        )
        return { entry: e, senses }
      })
      .filter(group => group.senses.length > 0)
  })

  /** 演变类型分布（基于未被类型筛选过滤的义项，保证点选后仍可见全貌） */
  const typeStats = computed(() => {
    const counts = new Map<DriftType, number>()
    DRIFT_TYPES.forEach(t => counts.set(t.id, 0))
    filteredEntries.value.forEach(group => {
      group.entry.senses
        .filter(s =>
          (selectedLanguage.value === 'all' || s.language === selectedLanguage.value) &&
          (selectedDegree.value === 'all' || s.degree === selectedDegree.value))
        .forEach(s => counts.set(s.type, (counts.get(s.type) ?? 0) + 1))
    })
    return DRIFT_TYPES.map(t => ({ ...t, count: counts.get(t.id) ?? 0 }))
  })

  const totalSenses = computed(() =>
    filteredEntries.value.reduce((sum, g) => sum + g.senses.length, 0)
  )

  /** 发生漂移（非稳定义项）的占比 */
  const driftRatio = computed(() => {
    const drifted = filteredEntries.value.reduce(
      (sum, g) => sum + g.senses.filter(s => s.type !== 'stable').length, 0)
    return totalSenses.value === 0 ? 0 : Math.round(drifted / totalSenses.value * 100)
  })

  function resetFilters() {
    searchQuery.value = ''
    selectedFamily.value = 'all'
    selectedLanguage.value = 'all'
    selectedType.value = 'all'
    selectedDegree.value = 'all'
  }

  const hasActiveFilter = computed(() =>
    searchQuery.value !== '' ||
    selectedFamily.value !== 'all' ||
    selectedLanguage.value !== 'all' ||
    selectedType.value !== 'all' ||
    selectedDegree.value !== 'all'
  )

  return {
    searchQuery, selectedFamily, selectedLanguage, selectedType, selectedDegree,
    languageOptions, filteredEntries, typeStats, totalSenses, driftRatio,
    resetFilters, hasActiveFilter,
  }
})

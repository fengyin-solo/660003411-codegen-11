<template>
  <div class="p-4 space-y-4">
    <!-- 筛选条件 -->
    <div class="bg-slate-800 rounded-lg p-4 border border-slate-700">
      <div class="flex flex-wrap items-center gap-2">
        <input
          v-model="store.searchQuery"
          placeholder="搜索词根 / 原始含义 / 语言 / 词义..."
          class="flex-1 min-w-[220px] bg-slate-900 border border-slate-600 rounded px-3 py-1.5 text-sm focus:outline-none focus:border-cyan-500"
        />
        <select v-model="store.selectedFamily" class="bg-slate-900 border border-slate-600 rounded px-2 py-1.5 text-sm text-slate-300">
          <option value="all">全部语系</option>
          <option v-for="f in LANGUAGE_FAMILIES" :key="f.id" :value="f.id">{{ f.name }}</option>
        </select>
        <select v-model="store.selectedLanguage" class="bg-slate-900 border border-slate-600 rounded px-2 py-1.5 text-sm text-slate-300">
          <option value="all">全部语言</option>
          <option v-for="lang in store.languageOptions" :key="lang" :value="lang">{{ lang }}</option>
        </select>
        <select v-model="store.selectedDegree" class="bg-slate-900 border border-slate-600 rounded px-2 py-1.5 text-sm text-slate-300">
          <option value="all">全部漂移强度</option>
          <option value="1">1 · 基本保留</option>
          <option value="2">2 · 明显偏移</option>
          <option value="3">3 · 完全分化</option>
        </select>
        <button
          v-if="store.hasActiveFilter"
          @click="store.resetFilters()"
          class="text-xs px-2 py-1.5 rounded border border-slate-600 text-slate-400 hover:text-cyan-400 hover:border-cyan-500"
        >重置筛选</button>
      </div>

      <!-- 演变类型快筛 -->
      <div class="flex flex-wrap gap-2 mt-3">
        <button
          @click="store.selectedType = 'all'"
          class="text-xs px-2.5 py-1 rounded-full border transition-colors"
          :class="store.selectedType === 'all'
            ? 'border-cyan-500 bg-cyan-500/10 text-cyan-300'
            : 'border-slate-600 text-slate-400 hover:border-slate-400'"
        >全部类型</button>
        <button
          v-for="t in store.typeStats"
          :key="t.id"
          @click="store.selectedType = store.selectedType === t.id ? 'all' : t.id"
          class="text-xs px-2.5 py-1 rounded-full border flex items-center gap-1.5 transition-colors"
          :style="store.selectedType === t.id
            ? { borderColor: t.color, color: t.color, backgroundColor: t.color + '1a' }
            : { borderColor: '#475569', color: '#94a3b8' }"
        >
          <span class="w-2 h-2 rounded-full" :style="{ backgroundColor: t.color }"></span>
          {{ t.label }}
          <span class="opacity-70">{{ t.count }}</span>
        </button>
      </div>
    </div>

    <!-- 统计概览 -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
      <div class="bg-slate-800 rounded-lg p-3 border border-slate-700">
        <div class="text-xs text-slate-500">命中词根</div>
        <div class="text-xl font-bold text-cyan-400">{{ store.filteredEntries.length }}</div>
      </div>
      <div class="bg-slate-800 rounded-lg p-3 border border-slate-700">
        <div class="text-xs text-slate-500">命中义项</div>
        <div class="text-xl font-bold text-slate-200">{{ store.totalSenses }}</div>
      </div>
      <div class="bg-slate-800 rounded-lg p-3 border border-slate-700">
        <div class="text-xs text-slate-500">发生漂移占比</div>
        <div class="text-xl font-bold text-orange-400">{{ store.driftRatio }}%</div>
      </div>
      <div class="bg-slate-800 rounded-lg p-3 border border-slate-700">
        <div class="text-xs text-slate-500">高度分化词根</div>
        <div class="text-xl font-bold text-red-400">{{ highDivergenceCount }}</div>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-if="store.filteredEntries.length === 0" class="bg-slate-800 rounded-lg p-10 border border-slate-700 text-center text-slate-500 text-sm">
      没有符合筛选条件的词根，试试放宽条件或<button @click="store.resetFilters()" class="text-cyan-400 hover:underline">重置筛选</button>
    </div>

    <!-- 按词根分组展示语义分化 -->
    <div v-for="{ entry, senses } in store.filteredEntries" :key="entry.id"
         class="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
      <div class="flex flex-wrap items-center gap-3 px-4 py-3 bg-slate-900/50 border-b border-slate-700">
        <span class="font-mono text-lg font-bold text-cyan-300">{{ entry.root }}</span>
        <span class="text-sm text-slate-400">{{ entry.protoLanguage }} · 本义「{{ entry.protoMeaning }}」</span>
        <span class="flex-1"></span>
        <span class="text-xs px-2 py-0.5 rounded-full flex items-center gap-1.5"
              :style="{ color: familyColor(entry.family), backgroundColor: familyColor(entry.family) + '1a', border: `1px solid ${familyColor(entry.family)}55` }">
          <span class="w-1.5 h-1.5 rounded-full" :style="{ backgroundColor: familyColor(entry.family) }"></span>
          {{ familyName(entry.family) }}
        </span>
        <span class="text-xs text-slate-500">{{ entry.period }}</span>
        <span class="text-xs px-2 py-0.5 rounded-full font-bold"
              :style="{ color: divergenceColor(divergenceOf(entry)), backgroundColor: divergenceColor(divergenceOf(entry)) + '1a' }">
          {{ divergenceLabel(divergenceOf(entry)) }}
        </span>
        <span class="text-xs text-slate-500">{{ senses.length }} 义项</span>
      </div>

      <div class="divide-y divide-slate-700/60">
        <div v-for="(s, i) in senses" :key="i" class="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2.5 hover:bg-slate-700/30">
          <span class="text-xs text-slate-500 w-16 flex-shrink-0">{{ s.language }}</span>
          <span class="font-mono text-sm font-bold w-40 flex-shrink-0" :style="{ color: familyColor(entry.family) }">{{ s.word }}</span>
          <span class="text-sm text-slate-200 flex-1 min-w-[160px]">{{ s.sense }}</span>
          <span class="text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap"
                :style="{ color: DRIFT_TYPE_MAP[s.type].color, backgroundColor: DRIFT_TYPE_MAP[s.type].color + '1a' }">
            {{ DRIFT_TYPE_MAP[s.type].label }}
          </span>
          <span class="flex items-center gap-0.5" :title="`漂移强度 ${s.degree}/3`">
            <span v-for="d in 3" :key="d" class="w-1.5 h-3 rounded-sm"
                  :style="{ backgroundColor: d <= s.degree ? degreeColor(s.degree) : '#334155' }"></span>
          </span>
          <span v-if="s.note" class="text-xs text-slate-500 w-full lg:w-[420px] italic">↳ {{ s.note }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  useDriftStore, LANGUAGE_FAMILIES, DRIFT_TYPE_MAP,
  divergenceOf, divergenceLabel, divergenceColor,
} from '../store/drift'
import type { DriftDegree } from '../types'

const store = useDriftStore()

const familyMap = Object.fromEntries(LANGUAGE_FAMILIES.map(f => [f.id, f]))
function familyName(id: string) { return familyMap[id]?.name ?? id }
function familyColor(id: string) { return familyMap[id]?.color ?? '#64748b' }

function degreeColor(degree: DriftDegree) {
  return divergenceColor(degree)
}

const highDivergenceCount = computed(() =>
  store.filteredEntries.filter(g => divergenceOf(g.entry) === 3).length
)
</script>

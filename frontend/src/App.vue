<template>
  <div class="min-h-screen bg-slate-900 text-slate-200">
    <header class="border-b border-slate-700 px-6 py-4">
      <h1 class="text-2xl font-bold text-cyan-400">语言词源图谱与多语系演化追踪</h1>
      <p class="text-sm text-slate-500 mt-1">D3.js力导向图 · 印欧语系演化 · 同源词对照 · 语义漂移观察 · 500+词根</p>
      <nav class="flex gap-2 mt-3">
        <button
          v-for="tab in TABS" :key="tab.id"
          @click="activeTab = tab.id"
          class="text-sm px-4 py-1.5 rounded-md border transition-colors"
          :class="activeTab === tab.id
            ? 'border-cyan-500 bg-cyan-500/10 text-cyan-300'
            : 'border-slate-600 text-slate-400 hover:border-slate-400'"
        >{{ tab.label }}</button>
      </nav>
    </header>
    <KeepAlive>
      <component :is="activeComponent" />
    </KeepAlive>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import EtymologyGraphView from './views/EtymologyGraphView.vue'
import SemanticDriftView from './views/SemanticDriftView.vue'

const TABS = [
  { id: 'graph', label: '词源图谱', component: EtymologyGraphView },
  { id: 'drift', label: '语义漂移观察', component: SemanticDriftView },
] as const

const activeTab = ref<(typeof TABS)[number]['id']>('graph')
const activeComponent = computed(() => TABS.find(t => t.id === activeTab.value)!.component)
</script>

<script setup>
import { ref } from 'vue'
import { useI18n } from './i18n/index.js'
import BalanceHero from './components/BalanceHero.vue'
import SettingsPanel from './components/SettingsPanel.vue'
import TransactionForm from './components/TransactionForm.vue'
import InsightPanel from './components/InsightPanel.vue'
import ProjectionList from './components/ProjectionList.vue'
import TransactionList from './components/TransactionList.vue'
import Calculator from './components/Calculator.vue'

const { t } = useI18n()
const activeTab = ref('setup')
const rightTab  = ref('projection')
const calculatorOpen = ref(false)
</script>

<template>
  <main class="app">
    <Calculator v-if="calculatorOpen" @close="calculatorOpen = false" />

    <BalanceHero @open-calculator="calculatorOpen = true" />

    <section class="layout">
      <!-- 左栏：设置 + 记账（tabbed） -->
      <div class="stack">
        <div class="mobile-tab-bar" role="tablist">
          <button
            role="tab"
            :class="['tab-btn', { 'is-active': activeTab === 'setup' }]"
            @click="activeTab = 'setup'"
          >
            {{ t.tabSetup }}
          </button>
          <button
            role="tab"
            :class="['tab-btn', { 'is-active': activeTab === 'transaction' }]"
            @click="activeTab = 'transaction'"
          >
            {{ t.tabTransaction }}
          </button>
        </div>

        <SettingsPanel :class="{ 'tab-hidden': activeTab !== 'setup' }" />
        <TransactionForm :class="{ 'tab-hidden': activeTab !== 'transaction' }" />
      </div>

      <!-- 右栏：Insight + Projection/History 切换 -->
      <div class="right-stack">
        <InsightPanel />

        <div class="panel right-secondary">
          <!-- 切换按钮 -->
          <div class="right-tabs" role="tablist">
            <button
              role="tab"
              :class="['right-tab-btn', { 'is-active': rightTab === 'projection' }]"
              @click="rightTab = 'projection'"
            >
              {{ t.tabProjection }}
            </button>
            <button
              role="tab"
              :class="['right-tab-btn', { 'is-active': rightTab === 'history' }]"
              @click="rightTab = 'history'"
            >
              {{ t.tabHistory }}
            </button>
          </div>

          <!-- 内容区 -->
          <ProjectionList v-if="rightTab === 'projection'" embedded />
          <TransactionList v-else embedded />
        </div>
      </div>
    </section>
  </main>
</template>

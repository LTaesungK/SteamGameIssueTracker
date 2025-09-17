<template>
    <main class="infographics-page">
        <h1>Charts</h1>
        <p v-if="loading">Loading reports...</p>
        <p v-else-if="error">{{ error }}</p>
        <div v-else>
            <p>Total Reports: {{ reports.length }}</p>
            <p>Bug Type Counts:</p>
            <ul>
                <li v-for="(count, bugType) in bugTypeCounts" :key="bugType">
                {{ bugType }}: {{ count }}
                </li>
            </ul>
        </div>
        <div :style="{ width: '600px' }">
            <VueUiDonut :config="config" :dataset="dataset" />
        </div>
    </main>
  </template>
  
  <script setup>
  import { ref, onMounted, computed} from 'vue'
  import { fetchAllReports } from '../utility/fetchAllReports.js'
  import { createPieChart } from '../utility/createPieChart.js'
  import { VueUiDonut } from 'vue-data-ui'
  import 'vue-data-ui/style.css'

  const reports = ref([])
  const loading = ref(false)
  const error = ref('')
  const q = ref('')
  const type = ref('')

  const dataset = [
  { name: 'Audio', values: [182], color: '#5865f2' },
  { name: 'Crash', values: [170], color: '#ed4245' },
  { name: 'Gameplay', values: [191], color: '#00adef' },
  { name: 'Graphical', values: [190], color: '#fee75c' },
  { name: 'Performance', values: [188], color: '#57f287' },
  { name: 'Other', values: [195], color: '#4b5563' }
]
    const { config } = createPieChart(dataset);

  const bugTypeCounts = computed(() => {
    const counts = {}
    reports.value.forEach(report => {
      const bugType = report.bugType || 'Unknown'
      counts[bugType] = (counts[bugType] || 0) + 1
    })
    console.log('Bug Type Counts:', counts)
    return counts
  })
  
  onMounted(async () => {
    await fetchAllReports({ reports, loading, error, q, type })
  });
  </script>
  
  <style lang="scss" scoped>
  .infographics-page {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
    padding: 2rem;
    background-color: #242424;
    color: #e0e0e0;
  
    h1 {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }
  
    p {
      font-size: 1.2rem;
      color: #ccc;
    }
  
    ul {
      list-style: none;
      padding: 0;
    }
  
    li {
      margin-bottom: 0.5rem;
      color: #fff;
    }
  }
  </style>
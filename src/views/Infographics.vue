<template>
    <main class="infographics-page">
        <!--<h1>Charts</h1>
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
        </div> -->
        <h1>Pie Chart</h1>
        <div class="chart-container">
            <VueUiDonut :config="configPie" :dataset="datasetPie" />
        </div>
        <h1>Stackbar Chart</h1>
        <div class="chart-container">
            <VueUiStackbar :config="configStack" :dataset="datasetStack" />
        </div>
    </main>
  </template>
  
  <script setup>
  import { ref, onMounted, computed} from 'vue'
  import { fetchAllReports } from '../utility/fetchAllReports.js'
  import { createPieChart } from '../utility/createPieChart.js'
  import { createStackChart } from '../utility/createStackChart.js'
  import { VueUiDonut } from 'vue-data-ui'
  import { VueUiStackbar } from "vue-data-ui";
  import 'vue-data-ui/style.css'

  const reports = ref([])
  const loading = ref(false)
  const error = ref('')
  const q = ref('')
  const type = ref('')

  const datasetPie = [
  { name: 'Audio', values: [182], color: '#5865f2' },
  { name: 'Crash', values: [170], color: '#ed4245' },
  { name: 'Gameplay', values: [191], color: '#00adef' },
  { name: 'Graphical', values: [190], color: '#fee75c' },
  { name: 'Performance', values: [188], color: '#57f287' },
  { name: 'Other', values: [195], color: '#4b5563' }
]

const datasetStack = [
  {
    name: 'Audio',
    series: [10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65],
    color: '#5865f2', // Dark blue
  },
  {
    name: 'Crash',
    series: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60],
    color: '#ed4245', // Dark blood red
  },
  {
    name: 'Gameplay',
    series: [12, 18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78],
    color: '#00adef', // Light grey blue
  },
  {
    name: 'Graphical',
    series: [8, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88, 96],
    color: '#fee75c', // Yellow/gold
  },
  {
    name: 'Performance',
    series: [20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75],
    color: '#57f287', // Dark green
  },
  {
    name: 'Other',
    series: [7, 14, 21, 28, 35, 42, 49, 56, 63, 70, 77, 84],
    color: '#4b5563', // Gray
  },
]
    const { config: configPie } = createPieChart(datasetPie);
    const { config: configStack } = createPieChart(datasetStack);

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

  .chart-container {
  width: 100%;
  max-width: 900px;
  height: auto;
  margin: 0 auto;
  padding: 1rem;
}
  </style>
<template>
    <main class="infographics-page">
      <div class="menu-wrapper">
        <div class="menu-options">
          <div class="menu-item">
            <label for="chart-select">Choose Chart Type:</label>
            <select id="chart-select" v-model="selectedChart">
              <option value="pie">Report Type Distribution</option>
              <option value="stack">Total Reports Over Time</option>
            </select>
        </div>
        <div class="menu-item">
          <label for="year-select">Filter by Year:</label>
          <select id="year-select" v-model="selectedYear">
            <option v-for="year in availableYears" :key="year" :value="year">
              {{ year }}
            </option>
          </select>
        </div>
      </div>
    </div>

    <div class="chart-wrapper">
      <div class="chart-header">
        <h1>{{ chartTitle }}</h1>
      </div>

      <div v-if="selectedChart === 'pie'">
        <div v-if="loading">
          <p>Preparing report... </p>
        </div>
        <div v-else>
          <VueUiDonut :config="configPie" :dataset="datasetPie" />
        </div>
      </div>

      <div v-else-if="selectedChart === 'stack'">
        <div v-if="loading">
          <p>Preparing report... </p>
        </div>
        <div v-else>
          <VueUiStackbar :config="configStack" :dataset="datasetStack" />
        </div>
      </div>
    </div>
  </main>
</template>
  
<script setup>
import { ref, onMounted, computed} from 'vue'
import { fetchAllReports } from '../utility/fetchAllReports.js'
import { createPieChart } from '../utility/createPieChart.js'
import { createStackChart } from '../utility/createStackChart.js'
import { VueUiDonut, VueUiStackbar } from 'vue-data-ui'
import 'vue-data-ui/style.css'

const reports = ref([])
const loading = ref(false)
const error = ref('')
const q = ref('')
const type = ref('')

const datasetPie = computed(() => generateDatasetPie())

const generateDatasetPie = () => {
  const colours = {
    AUDIO: '#5865f2', // Dark blue
    CRASH: '#ed4245', // Dark blood red
    GAMEPLAY: '#00adef', // Light grey blue
    GRAPHICAL: '#fee75c', // Yellow/gold
    PERFORMANCE: '#57f287', // Dark green
    OTHER: '#4b5563', // Gray
  }
  return Object.entries(bugTypeCounts.value).map(([name, count]) => {
    let color = colours[name] || '#eb459e33'
    return {
      name,
      values: [count],
      color,
    }
  })
}

const datasetStack = [
{
  name: 'Audio',
  series: [10, 25, 15, 40, 20, 35, 50, 30, 45, 60, 25, 70],
  color: '#5865f2', // Dark blue
},
{
  name: 'Crash',
  series: [5, 30, 10, 50, 15, 40, 20, 60, 25, 45, 30, 70],
  color: '#ed4245', // Dark blood red
},
{
  name: 'Gameplay',
  series: [12, 35, 18, 25, 24, 50, 30, 40, 36, 60, 42, 70],
  color: '#00adef', // Light grey blue
},
{
  name: 'Graphical',
  series: [8, 50, 16, 30, 24, 40, 32, 60, 40, 25, 48, 70],
  color: '#fee75c', // Yellow/gold
},
{
  name: 'Performance',
  series: [20, 45, 25, 35, 30, 60, 35, 50, 40, 25, 45, 70],
  color: '#57f287', // Dark green
},
{
  name: 'Other',
  series: [7, 40, 14, 20, 21, 50, 28, 30, 35, 60, 42, 70],
  color: '#4b5563', // Gray
},
]
const selectedChart = ref('pie')
const selectedYear = ref(new Date().getFullYear())
const availableYears = ref([])

const { config: configPie } = createPieChart(datasetPie)
const { config: configStack } = createStackChart(datasetStack)

const chartTitle = computed(() => {
  return selectedChart.value === 'pie' ? 'Report Type Distribution' : 'Total Reports Over Time'
})

const bugTypeCounts = computed(() => {
  const counts = {}
  reports.value.forEach(report => {
    const bugType = report.bugType || 'Unknown'
    counts[bugType] = (counts[bugType] || 0) + 1
  })
  console.log('Bug Type Counts:', counts)
  return counts
})

const isDatasetReady = computed(() => {
  return Object.keys(bugTypeCounts.value).length > 0
})

onMounted(async () => {
  await fetchAllReports({ reports, loading, error, q, type })
  const currentYear = new Date().getFullYear()
  availableYears.value = Array.from({ length: 10 }, (_, i) => currentYear - i)
})
</script>

<style lang="scss" scoped>
.infographics-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100%;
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

.menu-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  width: 100%;
  max-width: 800px;
}

.menu-header {
  background: #1f1f1f;
  padding: 0.5rem;
  text-align: center;
}

.menu-title {
  font-size: 1rem;
  color: #e0e0e0;
  text-align: center;
  margin-bottom: 1rem;
}

.menu-options {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
  width: 100%;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.menu-item label {
  font-size: 1rem;
  margin-bottom: 0.5rem;
  color: #e0e0e0;
}

.menu-item select {
  padding: 0.5rem;
  border-radius: 8px;
  border: 1px solid #3a3a3a;
  background: #242424;
  color: #e0e0e0;
  outline: none;
  cursor: pointer;
}

.menu-item select:hover {
  border-color: #646cff;
}

.chart-wrapper {
  width: 100%;
  max-width: 1100px;
  border: 1px solid #3a3a3a;
  border-radius: 12px;
  overflow: hidden;
  background: #2b2b2b;
}

.chart-header {
  background: #1f1f1f;
  padding: 0.9rem 1rem;
  border-bottom: 1px solid #3a3a3a;
  font-weight: 600;
  color: #d7d7d7;
  text-align: center;
}

.chart-header h1 {
  font-size: 1.5rem;
  margin: 0;
  text-transform: capitalize;
}

.chart-content {
  padding: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
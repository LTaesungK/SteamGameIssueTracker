<template>
  <main class="infographics-page">
    <h1>INFOGRAPHICS DASHBOARD</h1>

    <div class="one-in-line-charts-container">
      <div class="expanded-chart-wrapper">
        <div class="altered-chart-header">
          <label for="month-select">Reports Trend Over Time: </label>
          <select id="month-select" v-model="selectedYear">
            <option v-for="year in availableYears" :key="year" :value="year">
              {{ year }}
            </option>
          </select>
        </div>
        <div v-if="loading">
          <p>Preparing report... </p>
        </div>
        <div v-else>
          <div class="double-chart-wrapper">
            <VueUiXy :config="configXY" :dataset="datasetXY" />
            <VueUiStackbar :config="configStack" :dataset="datasetStack" />
          </div>
        </div>
      </div>
    </div>

    <div class="two-in-line-charts-container">
      <div class="chart-wrapper">
        <div class="chart-header">
          <label>Report Type Distribution ({{ selectedYear }})</label>
        </div>
        <div v-if="loading">
          <p>Preparing report... </p>
        </div>
        <div v-else>
          <VueUiDonut :config="configPie" :dataset="datasetPie" />
        </div>
      </div>

      <div class="chart-wrapper">
        <div class="chart-header">
          <label for="month-select">Report Type Count ({{ selectedYear }}): </label>
          <select id="month-select" v-model="selectedMonth">
            <option value="All Months">All Months</option>
            <option v-for="(month, index) in availableMonths" :key="index" :value="index">
              {{ month }}
            </option>
          </select>
        </div>
        <div v-if="loading">
          <p>Preparing report... </p>
        </div>
        <div v-else>
          <VueUiHorizontalBar :config="configHoriBar" :dataset="datasetHoriBar" />
        </div>
      </div>
    </div>

    <div class="one-in-line-charts-container">
      <div class="expanded-chart-wrapper">
        <div class="altered-chart-header">
          <label for="month-select">Report Frequency Heatmap: </label>
          <select id="month-select" v-model="selectedYearExcludeAllTime">
            <option v-for="year in availableYearsExcludeAllTime" :key="year" :value="year">
              {{ year }}
            </option>
          </select>
        </div>
        <div v-if="loading">
          <p>Preparing report... </p>
        </div>
        <div v-else>
          <VueUiHeatmap :config="configHeatmap" :dataset="datasetHeatmap" />
          <p>Note: {{ selectedYearExcludeAllTime }} begins on the first {{ firstDay }}</p>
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
import { createXYChart } from '../utility/createXYChart.js'
import { createHoriBarChart } from '../utility/createHoriBarChart.js'
import { createHeatmapChart } from '../utility/createHeatmap.js'
import { VueUiDonut, VueUiHorizontalBar, VueUiStackbar, VueUiXy, VueUiHeatmap } from 'vue-data-ui'
import 'vue-data-ui/style.css'

const reports = ref([])
const loading = ref(false)
const error = ref('')
const q = ref('')
const type = ref('')

const selectedMonth = ref('All Months');

const firstDay = computed(() => {
  const year = selectedYearExcludeAllTime.value !== 'All Time' ? selectedYearExcludeAllTime.value : new Date().getFullYear();
  const startOfYear = new Date(year, 0, 1);
  return dayNames[startOfYear.getDay()];
});

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const availableMonths = ref([
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]);

const colours = {
    AUDIO: '#5865f2', // Dark blue
    CRASH: '#ed4245', // Dark blood red
    GAMEPLAY: '#00adef', // Light grey blue
    GRAPHICAL: '#fee75c', // Yellow/gold
    PERFORMANCE: '#57f287', // Dark green
    OTHER: '#4b5563', // Gray
};

const shapes = { //not using shapes in XY chart right now (different shapes cause clutter)
    AUDIO: 'circle',
    CRASH: 'triangle',
    GAMEPLAY: 'square',
    GRAPHICAL: 'diamond',
    PERFORMANCE: 'pentagon',
    OTHER: 'hexagon',
};

const datasetPie = computed(() => generateDatasetPie())

const generateDatasetPie = () => {
  const filteredReports = reports.value.filter((report) => {
    const year = new Date(report.date).getFullYear()
    return selectedYear.value === 'All Time' || year === selectedYear.value
  })

  const counts = {}
  filteredReports.forEach((report) => {
    const bugType = report.bugType || 'UNKNOWN'
    counts[bugType] = (counts[bugType] || 0) + 1
  })

  return Object.entries(counts).map(([name, count]) => {
    const color = colours[name] || '#eb459e33'
    return {
      name,
      values: [count],
      color,
    }
  })
}

const datasetHoriBar = computed(() => generateDatasetHoriBar())

const generateDatasetHoriBar = () => {
  const filteredReports = reports.value.filter((report) => {
    const year = new Date(report.date).getFullYear();
    const month = new Date(report.date).getMonth();
    return (
      (selectedYear.value === 'All Time' || year === selectedYear.value) &&
      (selectedMonth.value === 'All Months' || month === selectedMonth.value)
    );
  });

  const counts = {};
  filteredReports.forEach((report) => {
    const bugType = report.bugType || 'UNKNOWN';
    counts[bugType] = (counts[bugType] || 0) + 1;
  });

  return Object.entries(counts).map(([name, count]) => {
    const color = colours[name] || '#eb459e33';
    return {
      name,
      value: [count],
      color,
    };
  });
};

const datasetStack = computed(() => generateDatasetStack())

const generateDatasetStack = () => {
  const countsByBugType = {}

  reports.value.forEach((report) => {
    const bugType = report.bugType || 'UNKNOWN'
    const date = new Date(report.date)
    const year = date.getFullYear()
    const month = date.getMonth()

    if (selectedYear.value === 'All Time' || year === selectedYear.value) {
      if (!countsByBugType[bugType]) {
        countsByBugType[bugType] = new Array(12).fill(0)
      }
      countsByBugType[bugType][month]++
    }
  })

  return Object.entries(countsByBugType).map(([name, series]) => {
    const color = colours[name] || '#eb459e33'
    return {
      name,
      series,
      color,
    }
  })
}

const datasetXY= computed(() => generateDatasetXY())

const generateDatasetXY = () => {
  const countsByBugType = {}

  reports.value.forEach((report) => {
    const bugType = report.bugType || 'UNKNOWN'
    const date = new Date(report.date)
    const year = date.getFullYear()
    const month = date.getMonth()

    if (selectedYear.value === 'All Time' || year === selectedYear.value) {
      if (!countsByBugType[bugType]) {
        countsByBugType[bugType] = new Array(12).fill(0)
      }
      countsByBugType[bugType][month]++
    }
  })

  return Object.entries(countsByBugType).map(([name, series]) => {
    const color = colours[name] || '#eb459e33'
    const shape = shapes[name] || 'circle'
    return {
      name,
      series,
      color,
      type: 'line',
      useArea: false,
      useProgression: false,
      dataLabels: true,
      smooth: false,
      dashed: true,
      useTag: 'none'
    }
  })
}
const datasetHeatmap = computed(() => generateDatasetHeatmap())

const generateDatasetHeatmap = () => {
  const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

  const year = selectedYearExcludeAllTime.value !== 'All Time' ? selectedYearExcludeAllTime.value : new Date().getFullYear()
  const startOfYear = new Date(year, 0, 1)
  const endOfYear = new Date(year, 11, 31)

  const totalDays = Math.floor((endOfYear - startOfYear) / 86400000) + 1
  const totalWeeks = Math.ceil((totalDays + startOfYear.getDay()) / 7)

  const countsByDay = {}
  dayNames.forEach(day => {
    countsByDay[day] = new Array(totalWeeks).fill(0)
  })

  reports.value.forEach((report) => {
    const date = new Date(report.date)
    const yr = date.getFullYear()

    if (selectedYearExcludeAllTime.value === 'All Time' || yr === selectedYearExcludeAllTime.value) {
      const weekIndex = getWeekOfYearDynamic(date, startOfYear)
      const day = dayNames[date.getDay()]
      if (weekIndex >= 0 && weekIndex < totalWeeks) {
        countsByDay[day][weekIndex]++
      }
    }
  })

  const dataset = Object.entries(countsByDay).map(([name, values]) => {
    return { name, values }
  })

  return dataset
}

function getWeekOfYearDynamic(date, startOfYear) {
  const dayMs = 86400000
  const daysSinceStart = Math.floor((date - startOfYear) / dayMs)
  const offset = startOfYear.getDay()
  return Math.floor((daysSinceStart + offset) / 7)
}



const selectedChart = ref('pie')
const selectedYear = ref(new Date().getFullYear())
const selectedYearExcludeAllTime = ref(new Date().getFullYear())
const availableYears = ref([])
const availableYearsExcludeAllTime = ref([])

const { config: configPie } = createPieChart(datasetPie)
const { config: configStack } = createStackChart(datasetStack)
const { config: configXY } = createXYChart(datasetXY)
const { config: configHoriBar } = createHoriBarChart(datasetHoriBar)
const {config: configHeatmap} = createHeatmapChart(datasetHeatmap)

const chartTitle = computed(() => {
  return selectedChart.value === 'pie' ? 'Report Type Distribution' : 'Total Reports Over Time'
})

onMounted(async () => {
  await fetchAllReports({ reports, loading, error, q, type })

  const reportsByYear = {}
  reports.value.forEach((report) => {
    const year = new Date(report.date).getFullYear()
    reportsByYear[year] = (reportsByYear[year] || 0) + 1
  })
  const yearsSet = new Set()
  reports.value.forEach((report) => {
    const year = new Date(report.date).getFullYear()
    yearsSet.add(year)
  })
  
  availableYears.value = ['All Time', ...Array.from(yearsSet).sort((a, b) => b - a)]
  availableYearsExcludeAllTime.value = [...Array.from(yearsSet).sort((a, b) => b - a)]
  
})
</script>

<style lang="scss" scoped>
.infographics-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100%;
  padding: 2rem;
  background: transparent;
  //background-color: #242424;
  color: #e0e0e0;

  h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    text-shadow: black 2px 2px 4px;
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
  font-size: 18px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.menu-item label {
  font-size: 20px;
  // margin-bottom: 0.5rem;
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

.two-in-line-charts-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
  width: 100%;
  margin-bottom: 2rem; 
}

.one-in-line-charts-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
  width: 100%;
  margin-bottom: 2rem; 

}

.chart-wrapper {
  flex: 1 1 45%;
  max-width: 600px;
  border: 1px solid #3a3a3a;
  border-radius: 12px;
  overflow: hidden;
  background: #242424;
}

.expanded-chart-wrapper {
  flex: 1 1 45%;
  max-width: 1232px;
  border: 1px solid #3a3a3a;
  border-radius: 12px;
  overflow: hidden;
  background: #242424;
}

.expanded-chart-wrapper p {
  text-align: right;
  margin: 0.5rem 0;
  color: #e0e0e0; 
  font-size: 1rem;
  line-height: 1.5; 
  padding-right: 0.5rem;
}

.double-chart-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  max-width: 1233px;
  border: 1px solid #3a3a3a;
  border-radius: 12px;
  border-top-left-radius: 0px;
  border-top-right-radius: 0px;
  overflow: hidden;
  background: #242424;
}

.chart-header {
  background: #1f1f1f;
  padding: 0.9rem 1rem;
  border-bottom: 1px solid #3a3a3a;
  font-weight: 600;
  color: #d7d7d7;
  text-align: center;
}

.chart-header h1, label {
  font-size: 1.5rem;
  margin: 0;
  text-transform: capitalize;
}

.chart-header select {
  height: 30px;
  width: 140px;
  border-radius: 10px;
  cursor: pointer;
  background-color: #1f1f1f;
  border: 0px solid #3a3a3a;
  color: #e0e0e0;
  font-weight: 600;
  font-size: 1.5rem;
  text-transform: capitalize;
  font-style: italic;
}

.altered-chart-header {
  background: #1f1f1f;
  padding: 0.9rem 1rem;
  border-bottom: 1px solid #3a3a3a;
  font-weight: 600;
  color: #d7d7d7;
  text-align: center;
}

.altered-chart-header h1, label {
  font-size: 1.5rem;
  margin: 0;
  text-transform: capitalize;
}

.altered-chart-header select {
  height: 30px;
  width: 110px;
  border-radius: 10px;
  cursor: pointer;
  background-color: #1f1f1f;
  border: 0px solid #3a3a3a;
  color: #e0e0e0;
  font-weight: 600;
  font-size: 1.5rem;
  text-transform: capitalize;
  font-style: italic;
}

@media (min-width: 768px) {
  .double-chart-wrapper > * {
    flex-wrap: nowrap;
    flex: 1 1 50%;
    max-width: 50%;
  }
}

@media (max-width: 768px) {

  .infographics-page h1 {
    text-align: center;
    font-size: 1.5rem !important;
  }

  .chart-header h1, label, select {
    font-size: 1rem;
  }

  .chart-header select {
    height: 25px;
    width: 110px;
  }

  .altered-chart-header h1, label, select {
    font-size: 1rem !important;
  }

  .chart-wrapper {
    flex: 1 1 100%;
  }

  .double-chart-wrapper {
    flex-wrap: wrap;
    flex: 1 1 100%;
    max-width: 100%;
  }

}
</style>
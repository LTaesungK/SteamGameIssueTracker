<template>
  <main class="home-page">
    <h1>Home</h1>
    <p>Bug Reports</p>

    <div class="submissions-list">
      <div class="list-header">
        <span class="col topic">Topic</span>
        <span class="col author">Author</span>
        <span class="col date">Date</span>
      </div>

      <div
        v-for="r in reports"
        :key="r._id.$oid"
        class="list-row"
      >
        <div class="col topic">
          <h3 class="title">{{ r.title }}</h3>
          <div class="bugtype-text">{{ r.bugType }}</div>
        </div>

        <div class="col author">{{ r.steam?.displayName || '—' }}</div>
        <div class="col date">{{ formatDate(r.date) }}</div>
      </div>
    </div>
  </main>
</template>


<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const reports = ref([])
const loading = ref(false)
const error = ref('')
const q = ref('') // optional search box

const formatDate = d => (d ? new Date(d).toLocaleDateString() : '')

const fetchReports = async () => {
  loading.value = true; error.value = ''
  try {
    const { data } = await axios.get('/api/reports', { params: { q: q.value || undefined } })
    reports.value = data?.ok ? data.items : (Array.isArray(data) ? data : [])
  } catch (e) {
    error.value = 'Failed to load reports'
  } finally {
    loading.value = false
  }
}

onMounted(fetchReports)
</script>



<style lang="scss" scoped>
.home-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  padding: 2rem;
  background: #242424;
  color: #e0e0e0;

  h1 {
    font-size: 2.2rem;
    margin-bottom: .5rem;
  }

  p {
    margin-bottom: 1.25rem;
    color: #cfcfcf;
  }
}

.submissions-list {
  width: 100%;
  max-width: 1100px;
  border: 1px solid #3a3a3a;
  border-radius: 12px;
  overflow: hidden;
  background: #2b2b2b;
}

.list-header,
.list-row {
  display: grid;
  grid-template-columns: 1.6fr .6fr .4fr; /* Topic | Author | Date */
  gap: 1rem;
  align-items: center;
}

.list-header {
  padding: 0.9rem 1rem;
  background: #1f1f1f;
  border-bottom: 1px solid #3a3a3a;
  font-weight: 600;
  color: #d7d7d7;

  .col {
    text-transform: uppercase;
    font-size: .82rem;
    letter-spacing: .03em;
  }
}

.list-row {
  padding: 1rem;
  border-bottom: 1px solid #3a3a3a;
  transition: background 0.2s ease;

  &:hover {
    background: #313131;
  }

  .title {
    margin: 0 0 .25rem;
    font-size: 1rem;
    color: #f0f0f0;
  }

  .bugtype-text {
    font-size: .85rem;
    color: #9ca3af; /* subtle grey */
    text-transform: uppercase; /* optional, makes AUDIO/CRASH stand out */
  }
}

/* Responsive (mobile) */
@media (max-width: 720px) {
  .list-header {
    display: none;
  }

  .list-row {
    grid-template-columns: 1fr;

    .col {
      margin-bottom: .25rem;
    }

    .col.author,
    .col.date {
      font-size: .9rem;
      opacity: .9;
    }
  }
}
</style>

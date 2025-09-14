<template>
  <main class="home-page">

    <h1>Home</h1>
    <p>Bug Reports</p>

    <div class="submissions-list">
      <div class="list-header">
        <span class="col topic">Topic</span>
        <span class="col author">Author</span>
        <span class="col date">Date</span>
        <span class="col actions" v-if="isAdmin">Actions</span>
      </div>

      <div v-if="loading" class="list-row"><div>Loading…</div></div>
      <div v-else-if="error" class="list-row"><div>{{ error }}</div></div>
      <div v-else-if="!reports.length" class="list-row"><div>No reports yet.</div></div>

      <div
        v-for="r in reports"
        :key="r._id"
        class="list-row"
      >
        <div class="col topic">
          <h3 class="title">{{ r.title }}</h3>
          <div class="bugtype-text">{{ r.bugType }}</div>
        </div>
        <div class="col author">{{ r.steam?.displayName || '—' }}</div>
        <div class="col date">{{ formatDate(r.date) }}</div>

        <div class="col actions" v-if="isAdmin">
          <button class="btn-danger" @click="deleteReport(r._id)">Delete</button>
        </div>
      </div>
    </div>
  </main>
</template>



<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

// Send cookies (session) with requests like /me, /auth, /logout
axios.defaults.withCredentials = true

const reports = ref([])
const loading = ref(false)
const error = ref('')

const isAdmin = ref(false)       // <-- admin flag
const loadingUser = ref(true)

const formatDate = d => (d ? new Date(d).toLocaleDateString() : '')

const fetchMe = async () => {
  loadingUser.value = true
  try {
    const { data } = await axios.get('/me') // proxied to backend
    isAdmin.value = !!data?.user?.isAdmin
  } catch {
    isAdmin.value = false
  } finally {
    loadingUser.value = false
  }
}

const fetchReports = async () => {
  loading.value = true
  error.value = ''
  try {
    const { data } = await axios.get('/api/reports')
    reports.value = data?.ok ? data.items : (Array.isArray(data) ? data : [])
  } catch (e) {
    error.value = 'Failed to load reports'
  } finally {
    loading.value = false
  }
}

const deleteReport = async (id) => {
  if (!isAdmin.value) return
  const sure = window.confirm('Delete this report? This cannot be undone.')
  if (!sure) return

  try {
    await axios.delete(`/api/reports/${id}`)
    // remove from local list
    reports.value = reports.value.filter(r => r._id !== id)
  } catch (e) {
    alert('Failed to delete report')
  }
}

onMounted(async () => {
  await fetchMe()
  await fetchReports()
})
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
  background: #2b2b2b;

  /* Make the list a fixed-height scrollable box */
  height: 70vh;               /* stays on screen */
  overflow-y: auto;           /* scroll inside the box */
  overflow-x: hidden;
  overscroll-behavior: contain;
}

/* Keep the header visible while scrolling */
.list-header {
  position: sticky;
  top: 0;
  z-index: 2;

  padding: 0.9rem 1rem;
  background: #1f1f1f;        /* solid bg over scrolled content */
  border-bottom: 1px solid #3a3a3a;
  font-weight: 600;
  color: #d7d7d7;

  display: grid;
  grid-template-columns: 1.4fr .4fr .4fr .4fr;
  gap: 1rem;

  .col {
    text-transform: uppercase;
    font-size: .82rem;
    letter-spacing: .03em;
  }
}

/* Grid layout: Topic | Author | Date | Actions */
.list-row {
  display: grid;
  grid-template-columns: 1.4fr .4fr .4fr .4fr;
  gap: 1rem;
  align-items: center;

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
    color: #9ca3af;
    text-transform: uppercase;
  }
}

/* Actions column */
.col.actions { text-align: right; }

/* Danger button */
.btn-danger {
  padding: .4rem .7rem;
  border-radius: .4rem;
  border: 1px solid #7f1d1d;
  background: #991b1b;
  color: #fff;
  font-size: .85rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;
}
.btn-danger:hover {
  background: #b91c1c;
  border-color: #991b1b;
}

.author, .date { text-align: center; }

/* Mobile responsive */
@media (max-width: 720px) {
  .list-header { display: none; }

  .list-row {
    grid-template-columns: 1fr;
    .col { margin-bottom: .25rem; }
    .col.actions {
      text-align: left;
      margin-top: .25rem;
    }
  }
}
</style>

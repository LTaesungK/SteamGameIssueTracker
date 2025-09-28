<template>
  <main class="home-page">


    <div class="search-bar">
      <input
        v-model="q"
        @input="debouncedFetch"
        @keydown.enter.prevent="fetchReports"
        type="search"
        placeholder="Search..."
        class="search"
      />
      <button
        v-if="q"
        class="clear-btn"
        @click="clearSearch"
        aria-label="Clear search"
        title="Clear"
      >

        <span class="material-icons">close</span>
      </button>
      <select
      v-model="selectedType"
      class="bug-type-select"
      @change="onTypeChange"
    >
      <option v-for="bt in bugTypes" :key="bt" :value="bt">{{ bt }}</option>
    </select>

    <select 
    v-model="selectedSort" 
    class="sort-select" 
    @change="onSortChange"
    >
      <option v-for="so in sortOptions" :key="so" :value="so">{{ so }}</option>

    </select>
    </div>

  <div class="submissions-list" :class="{ 'has-actions': user?.isAdmin && !viewAsUser }">
      <div class="list-header">
        <span class="col topic">Topic</span>
        <span class="col author">Author</span>
        <span class="col date">Date</span>
        <span class="col likes">Likes</span>
        <span class="col actions" v-if="user?.isAdmin && !viewAsUser">Actions</span>
      </div>

      <div v-if="loading" class="list-row"><div>Loading…</div></div>
      <div v-else-if="error" class="list-row"><div>{{ error }}</div></div>
      <div v-else-if="!reports.length" class="list-row"><div>No reports yet.</div></div>

      <div
  v-for="r in reports"
  :key="r._id"
  class="list-row"
  @click="openDetails(r)"
>
  <div class="col topic">
    <h3 class="title">{{ r.title }}</h3>

    <div class="type-and-tag">
      <span class="bugtype-text" :style="{ backgroundColor: getTagColor(r.bugType) }">{{ r.bugType }}</span>
      <template v-if="r.admin?.fixed || r.admin?.viewed">
        <span class="sep"> | </span>
        <span
          class="admin-tag"
          :class="{ fixed: r.admin?.fixed, viewed: !r.admin?.fixed && r.admin?.viewed }"
        >
          {{ r.admin?.fixed ? 'Fixed' : 'Viewed' }}
        </span>
      </template>
    </div>
  </div>

        <div class="col author">{{ r.steam?.displayName || '—' }}</div>
        <div class="col date">{{ formatDate(r.date) }}</div>

        <div class="col likes">
          <div class="like-wrap">
            <span class="like-symbol material-icons" :class="{ liked: r.liked }">thumb_up</span>
            <span class="like-count">{{ formatLikes(r.likeCount || 0) }}</span>
          </div>
        </div>

        <div class="col actions">
          <div v-if="user?.isAdmin && !viewAsUser" style="display:inline-block;margin-left:8px;">
            <button class="btn-danger" :disabled="deleting.has(r._id)" @click.stop="onClickDelete(r)">
              {{ deleting.has(r._id) ? 'Deleting…' : 'Delete' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <vue-awesome-paginate
    :total-items="totalItems"
    :items-per-page="limit"
    :max-pages-shown="5"
    v-model="page"
    :disable-breakpoint-buttons="false"
    :show-breakpoint-buttons="false"
    :show-ending-buttons="true"
    :hide-prev-next-when-ends="false"
    @click="pageClickHandler"
  >

  <template #prev-button>
    <span>
      <span class ="material-icons">chevron_left </span>
    </span>
  </template>

  <template #first-page-button>
    <span class ="material-icons">first_page </span>
  </template>

  <template #last-page-button>
    <span class ="material-icons">last_page </span>
  </template>

  <template #next-button>
    <span class ="material-icons">chevron_right </span>
  </template>
</vue-awesome-paginate>

  </main>

  <ExpandReport
    :open="showDetails"
    :report="selectedReport"
    :liked="selectedReport?.liked"
    :likeCount="selectedReport?.likeCount"
    :canLike="!!user"
    :isAdmin="!!user?.isAdmin"
    :viewAsUser="!!viewAsUser" 
    @close="showDetails = false; selectedReport = null"
    @toggle-like="(r) => toggleLike(r)"
    @admin-updated="onAdminUpdated"
    
  />

  <ConfirmDelete
    id="delete-report"
    :open="showConfirm"
    title="Confirm delete"
    :message="reportToDelete ? `Are you sure you want to delete “${reportToDelete.title}”? This cannot be undone.` : ''"
    confirm-text="Yes, delete"
    cancel-text="Cancel"
    @confirm="onConfirmDelete"
    @cancel="onCancelDelete"
  />
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import ConfirmDelete from '../components/confirmDelete.vue'
import ExpandReport from '../components/expandReport.vue'
import { fetchReports } from '../utility/fetchReports.js'
import { useAuth } from '../stores/auth.js'
import { formatLikes } from '../utility/formatLikes.js'


axios.defaults.withCredentials = true

const doFetch = () =>
  fetchReports({ reports, loading, error, totalItems, q, type, page, limit, sort })

const clearSearch = () => {
  q.value = ''
  page.value = 1
  doFetch()
}
// Auth store
const { user, setLogin, logout, viewAsUser } = useAuth()

// ===== State =====
const reports = ref([])
const loading = ref(false)
const error = ref('')
const loadingUser = ref(true)
const q = ref('')
const deleting = ref(new Set())
const liking = ref(new Set())

// Pagination and filters
const totalItems = ref(0)
const page = ref(1)
const limit = ref(20)
const type = ref('')
const bugTypes = ['ALL', 'AUDIO', 'CRASH', 'GAMEPLAY', 'GRAPHICAL', 'PERFORMANCE', 'OTHER']
const selectedType = ref('ALL')

const sort = ref('')
const selectedSort = ref('LATEST')
const sortOptions = ['LATEST', 'OLDEST', 'MOST LIKED', 'LEAST LIKED']

function onSortChange(){
  sort.value = selectedSort.value === 'LATEST' ? '' : selectedSort.value
  page.value = 1
  fetchReports({reports, loading, error, totalItems, q, type, page, limit, sort})
}


function onTypeChange() {
  type.value = selectedType.value === 'ALL' ? '' : selectedType.value
  page.value = 1
  fetchReports({reports, loading, error, totalItems, q, type, page, limit, sort})
}

// Modal state (details)
const showDetails = ref(false)
const selectedReport = ref(null)

// Modal state (delete)
const showConfirm = ref(false)
const reportToDelete = ref(null)

// ===== Utils =====
const formatDate = d => (d ? new Date(d).toLocaleDateString() : '')

// Open details
function openDetails(r) {
  selectedReport.value = r
  showDetails.value = true
}

// ===== Auth (/me) =====
const fetchMe = async () => {
  loadingUser.value = true
  try {
    const { data } = await axios.get('/me')
    // persist in store so other views reuse it
    setLogin(data?.user?.steamId, data?.user?.profile, data?.user?.isAdmin === true)
  } catch (e) {
    if (e?.response?.status === 401) {
      logout()
    }
  } finally {
    loadingUser.value = false
  }
}

  const getTagColor = (bugType) => {
  switch (bugType?.toLowerCase()) {
    case 'audio':
      return '#5865f233'; // dark blue 
    case 'crash':
      return '#ed424533'; // dark blood red 
    case 'gameplay':
      return '#00adef33'; // light grey blue 
    case 'graphical':
      return '#fee75c33'; // yellow/gold
    case 'performance':
      return '#57f28733'; // dark green
    case 'other':
      return '#4b5563'; // gray
    default:
      return '#eb459e33'; // pink?
  }
}

// Pager click handler from vue-awesome-paginate
const pageClickHandler = (newPage) => {
  if (newPage && newPage !== page.value) page.value = newPage
  fetchReports({reports, loading, error, totalItems, q, type, page, limit, sort})
}

// debounce fetch while typing (also reset to page 1)
let t
const debouncedFetch = () => { clearTimeout(t); page.value = 1; t = setTimeout(() => fetchReports({reports, loading, error, totalItems, q, type, page, limit, sort}), 300) }

// ===== Delete flow (with modal) =====
const onClickDelete = (r) => {
  reportToDelete.value = r
  showConfirm.value = true
}

const onCancelDelete = () => {
  showConfirm.value = false
  reportToDelete.value = null
}

const onConfirmDelete = async () => {
  const r = reportToDelete.value
  showConfirm.value = false
  reportToDelete.value = null
  if (!r?._id) return
  await deleteReport(r._id)
}

const deleteReport = async (id) => {
  if (!id) return
  if (!user.value?.isAdmin) {
    alert('Only admins can delete reports.')
    return
  }

  // optimistic remove
  deleting.value.add(id)
  const prev = reports.value
  reports.value = prev.filter(r => r._id !== id)

  try {
    const res = await axios.delete(`/api/reports/${id}`)
    if (!res.data?.ok) throw new Error(res.data?.error || 'Unknown delete error')
  } catch (e) {
    // rollback if it failed
    reports.value = prev
    const status = e?.response?.status
    const msg = e?.response?.data?.error || e.message || 'Failed to delete report.'
    alert(`Failed to delete (status ${status ?? 'n/a'}): ${msg}`)
    console.error('DELETE failed:', e?.response || e)
  } finally {
    deleting.value.delete(id)
  }
}

const toggleLike = async (report) => {
  if (!report || !report._id) return
  if (!user.value) {
    alert('Please log in to like reports.')
    return
  }

  const id = report._id
  liking.value.add(id)
  const prevReports = reports.value.map(r => ({ ...r }))
  const prevSelected = selectedReport.value ? { ...selectedReport.value } : null
  reports.value = reports.value.map(r => {
    if (r._id !== id) return r
    const liked = !r.liked
    const count = (r.likeCount || 0) + (liked ? 1 : -1)
    return { ...r, liked, likeCount: Math.max(0, count) }
  })

  if (selectedReport.value && selectedReport.value._id === id) {
    const cur = selectedReport.value
    const liked = !cur.liked
    const count = (cur.likeCount || 0) + (liked ? 1 : -1)
    selectedReport.value = { ...cur, liked, likeCount: Math.max(0, count) }
  }

  try {
  const url = `/api/reports/${encodeURIComponent(id)}/like`
  const res = await axios.post(url)
    if (!res.data?.ok) throw new Error(res.data?.error || 'Like failed')
    const { liked, count } = res.data
    reports.value = reports.value.map(r => r._id === id ? { ...r, liked, likeCount: count } : r)
    if (selectedReport.value && selectedReport.value._id === id) {
      selectedReport.value = { ...selectedReport.value, liked, likeCount: count }
    }
  } catch (e) {
    reports.value = prevReports
    if (prevSelected) selectedReport.value = prevSelected
    const status = e?.response?.status
    const body = e?.response?.data
    const reqUrl = e?.config?.url
    const reqMethod = e?.config?.method
    const msg = body?.error || e.message || 'Failed to like report.'
    alert(`Failed to like (status ${status ?? 'n/a'}): ${msg}`)
    console.error('Like failed:', { status, body, reqUrl, reqMethod, error: e })
  } finally {
    liking.value.delete(id)
  }
}

function onAdminUpdated({ id, admin }) {
  if (selectedReport?.value && (selectedReport.value._id === id || selectedReport.value.id === id)) {
    selectedReport.value = { ...selectedReport.value, admin: { ...admin } }
  }
  reports.value = reports.value.map(r => (r._id === id || r.id === id) ? { ...r, admin: { ...admin } } : r)
}

onMounted(async () => {
  await fetchMe()
  await fetchReports({reports, loading, error, totalItems, q, type, page, limit, sort})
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

  h1 { font-size: 2.2rem; margin-bottom: .5rem; }
  p  { margin-bottom: 1rem; color: #cfcfcf; }
}

.search-bar {
  width: 100%;
  max-width: 1000px;
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  gap: 0.5rem;
}
.search {
  flex: 1;
  padding: .65rem .85rem;
  border-radius: 10px;
  border: 1px solid #3a3a3a;
  background: #1f1f1f;
  color: #e0e0e0;
  outline: none;
}

.sep { color: #cfcfcf; opacity: .7; }
.admin-tag { font-weight: 500; }
.admin-tag.fixed { color: #c9ccca; }
.admin-tag.viewed { color: #c9ccca; }


.like-symbol { font-size: 16px; vertical-align: middle; margin-left: .5rem; color: #cfcfcf; opacity: 0.9; }
.like-symbol.liked { color: #646cff; opacity: 1; }
.search::placeholder { color: #9aa0a6; }
.search:focus { border-color: #646cff; }

.clear-btn {
  margin-left: .5rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border-radius: .5rem;
  border: 1px solid #3a3a3a;
  background: #2b2b2b;
  color: #e0e0e0;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;
}
.clear-btn:hover { background:#313131; }
.clear-btn .material-symbols-outlined { font-size: 22px; line-height: 1; }

.submissions-list {
  width: 100%;
  max-width: 1000px;
  border: 1px solid #3a3a3a;
  border-radius: 12px;
  overflow: visible;
  background: #2b2b2b;

  max-height: none;
  overflow-y: visible;
  overflow-x: hidden;
  overscroll-behavior: contain;
}
.list-header{
  position: sticky;
  top: 0;
  z-index: 2;
  padding: 0.9rem 1rem;
  background: #1f1f1f;        
  border-bottom: 1px solid #3a3a3a;
  font-weight: 600;
  color: #d7d7d7;
}

.list-row .col.topic { min-width: 0; }
.list-row .title {
  display: block;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.list-row .col.author{
  min-width: 0;
}
.list-row .author{
  display: block;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}



.list-header,
.list-row {
  display: grid;
  gap: 1rem;
  align-items: center;
  grid-template-columns: 1.6fr .6fr .4fr .32fr;
}
.author, .date { 
  text-align: center; 
}
.has-actions .list-header,
.has-actions .list-row {
  grid-template-columns: 1.2fr .6fr .4fr .32fr .3fr;
}

.list-header .col.topic, .list-row .col.topic { grid-column: 1; }
.list-header .col.author, .list-row .col.author { grid-column: 2; }
.list-header .col.date, .list-row .col.date { grid-column: 3; }
.list-header .col.likes, .list-row .col.likes { grid-column: 4; }
.list-header .col.actions, .list-row .col.actions { grid-column: 5; }

.has-actions .list-header .col.topic, .has-actions .list-row .col.topic { grid-column: 1; }
.has-actions .list-header .col.author, .has-actions .list-row .col.author { grid-column: 2; }
.has-actions .list-header .col.date, .has-actions .list-row .col.date { grid-column: 3; }
.has-actions .list-header .col.likes, .has-actions .list-row .col.likes { grid-column: 4; }
.has-actions .list-header .col.actions, .has-actions .list-row .col.actions { grid-column: 5; }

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

  &:hover { background: #313131; }

  .title { margin: 0 0 .25rem; font-size: 1rem; color: #f0f0f0; }
  .bugtype-text {
    display: inline-block;
    padding: 0.1rem 0.4rem;
    border-radius: 0.4rem;
    font-size: 0.75rem;
    font-weight: 600;
    font-style: italic;
    text-transform: uppercase;
    color: #fff;
    text-align: center;
    white-space: nowrap;
  }
}

.col.actions { text-align: right; }

.col.likes { text-align: right; }

.like-symbol { font-size: 18px; vertical-align: middle; margin-right: .4rem; color: #cfcfcf; }
.like-symbol.liked { color: #646cff; }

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

.like-wrap { display: inline-flex; align-items: center; gap: 0.45rem; }
.btn-like {
  display: inline-flex; align-items: center; justify-content: center;
  width: 36px; height: 36px; border-radius: 8px; border: 1px solid #3a3a3a;
  background: #2b2b2b; color: #e0e0e0; cursor: pointer; padding: 0;
}
.btn-like .material-icons { font-size: 18px; }
.btn-like.liked { background: #646cff; border-color: #646cff; color: #fff; }
.btn-like:disabled { opacity: 0.6; cursor: not-allowed; }
.like-count { font-weight: 700; color: #e0e0e0; }

.bug-type-select, .sort-select {
  margin-bottom: .1rem;
  margin-left: 0.5rem;
  padding: .65rem .85rem;
  border-radius: 10px;
  border: 1px solid #3a3a3a;
  background: #1f1f1f;
  color: #e0e0e0;
  outline: none;
  font-weight: 500;
  height: 36px;
  cursor: pointer;
}
.bug-type-select:hover , .sort-select:hover{ border-color: #646cff; }
.bug-type-select option , .sort-select option {
  background: #1f1f1f;
  color: #e0e0e0;

}

:deep(.pagination-container) {
    display: flex;
    column-gap: 10px;
    padding-top: 1.5rem;
  }

  :deep(.paginate-buttons) {
    height: 30px;
    width: 30px;
    border-radius: 10px;
    cursor: pointer;
    background-color: #3a3a3a;
    border: 0px solid #3a3a3a;
    color: #e0e0e0;
    font-weight: 600;
  }

  :deep(.paginate-buttons:hover) {
    background-color: #646cff;
  }

  :deep(.active-page) {
    background-color: #3a3a3a;
    border: 2px solid #646cff;
    color: white;
  }

  :deep(.active-page:hover) {
    background-color: #646cff;
  }

  :deep(.first-page-button) {
    font-size: 0.2rem;
  }

  :deep(.last-page-button) {
    font-size: 0.2rem;
  }

  :deep(.back-button) {
    font-size: 0.1rem;
  }

  :deep(.next-button) {
    font-size: 0.1rem;
  }

@media (max-width: 720px) {
  .list-header { display: none; }

  .list-row .col.author,
  .list-row .col.date,
  .list-row .col.likes {
    display: none;
  }

  .has-actions .list-row {
    grid-template-columns: 1fr .3fr;
  }

  .list-row {
    grid-template-columns: 1fr;
    &:hover { background: #313131; }
    .col { margin-bottom: .25rem; }

    .col.actions {  
      text-align: left;
      margin-top: .25rem; 
    }
  }

  .submissions-list {
    max-height: none;
    overflow: visible;
    margin-left: 0;
    max-width: 100%;
  }

  :deep(.pagination-container) {
    display: flex;
    column-gap: 5px;
    padding-top: 1rem;
    margin-right: 2.5rem;
    max-width: 20vh;
    size: 0.1rem;
  }

  :deep(.paginate-buttons) {
    height: 25px;
    width: 25px;
    border-radius: 10px;
    cursor: pointer;
    background-color: #3a3a3a;
    border: 0px solid #3a3a3a;
    color: #e0e0e0;
    font-weight: 600;
    font-size: 0.7rem;
  }

  :deep(.first-page-button) {
    font-size: 0.2rem;
  }

  :deep(.last-page-button) {
    font-size: 0.2rem;
  }
  
  :deep(.paginate-buttons:hover) {
    background-color: #646cff;
  }

  :deep(.active-page) {
    background-color: #3a3a3a;
    border: 2px solid #646cff;
    color: white;
  }

  :deep(.active-page:hover) {
    background-color: #646cff;
  }
  
  .search-bar {
    display: grid;
    grid-template-columns: 1fr auto;
    grid-auto-rows: 36px;
    grid-template-areas:
      "input clear"
      "select select";
    gap: 0.5rem;
    margin-bottom: 0.5rem;
    max-width: 100%;
    margin-left: 0;
  }
  .search { grid-area: input; }
  .clear-btn { 
    grid-area: clear; 
    margin-left: 0;
    margin-right: .3rem; 
  }
  .bug-type-select {
    grid-area: select;
    width: 48%;
    margin-left: 0;
  }

  .sort-select{
    grid-area: select;
    width: 48%;
    margin-left: 8.5rem;  
  }

}

</style>

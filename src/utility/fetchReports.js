import axios from 'axios'

// ===== List (/api/reports) =====
export const fetchReports = async ({ reports, loading, error, totalItems, q, type, page, limit, sort }) => {
  loading.value = true
  error.value = ''
  try {
    const url = `/api/reports?q=${encodeURIComponent(q.value)}&type=${encodeURIComponent(type.value)}&page=${page.value}&limit=${limit.value}&sort=${encodeURIComponent(sort.value)}`
    const { data } = await axios.get(url, { withCredentials: true })

    const items = Array.isArray(data) ? data : (data.items || [])
    reports.value = items.map(d => ({ ...d, _id: d._id || d.id }))
    totalItems.value = Number(data?.total ?? items.length)
  } catch (e) {
    console.error(e); error.value = 'Failed to load reports'
  } finally {
    loading.value = false
  }
}
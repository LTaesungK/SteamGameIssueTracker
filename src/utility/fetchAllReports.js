import axios from 'axios'

// ===== Test fetching all reports =====
export const fetchAllReports = async ({ reports, loading, error, q, type }) => {
  loading.value = true
  error.value = ''
  try {
    const url = `/api/reports?q=${encodeURIComponent(q.value)}&type=${encodeURIComponent(type.value)}`
    const { data } = await axios.get(url, { withCredentials: true })


    const items = Array.isArray(data) ? data : (data.items || [])
    reports.value = items.map(d => ({ ...d, _id: d._id || d.id }))
  } catch (e) {
    console.error('Error fetching all reports:', e)
    error.value = 'Failed to load all reports'
  } finally {
    loading.value = false
  }
};
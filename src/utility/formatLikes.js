export function formatLikes(n) {
  const num = Number(n) || 0
  const abs = Math.abs(num)
  if (abs < 1000) return String(num)

  if (abs < 1e6) {
    const v = num / 1e3
    const dec = Math.abs(v) < 10 ? 1 : 0
    return v.toFixed(dec).replace(/\.0$/, '') + 'k'
  }
  if (abs < 1e9) {
    const v = num / 1e6
    const dec = Math.abs(v) < 10 ? 1 : 0
    return v.toFixed(dec).replace(/\.0$/, '') + 'm'
  }
  const v = num / 1e9
  const dec = Math.abs(v) < 10 ? 1 : 0
  return v.toFixed(dec).replace(/\.0$/, '') + 'b'
}
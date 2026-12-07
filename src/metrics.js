window.addEventListener('load', () => {
  const nav = performance.getEntriesByType('navigation')[0]
  const paint = performance.getEntriesByType('paint')
  const m = {
    'DOM Content Loaded': nav ? Math.round(nav.domContentLoadedEventEnd) + ' мс' : '-',
    Load: nav ? Math.round(nav.loadEventEnd) + ' мс' : '-',
  }
  paint.forEach((p) => {
    m[p.name] = Math.round(p.startTime) + ' мс'
  })
  console.table(m)
  window.__APP_METRICS__ = m
})

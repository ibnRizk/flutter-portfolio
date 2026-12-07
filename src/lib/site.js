import cv from '@/assets/mohamed-ezzat-cv.pdf'
import store from '@/data/store.json'

export const site = {
  name: 'Mohamed Ezzat',
  role: 'Flutter Developer',
  location: 'Cairo, Egypt',
  email: 'mohammed.ezzatt00@gmail.com',
  phone: '+201026692536',
  linkedin: 'https://www.linkedin.com/in/mohamed-e-6a99a0224/',
  whatsapp: `https://wa.me/201026692536?text=${encodeURIComponent('Hi Mohamed! I came from your portfolio.')}`,
  cv,
}

const BASE = import.meta.env.BASE_URL

export const storeOf = (slug) => store[slug] || { shots: [] }
export const iconOf = (slug) => { const s = storeOf(slug); return s.icon ? `${BASE}apps/${slug}/${s.icon}` : null }
export const shotsOf = (slug) => storeOf(slug).shots.map(s => ({ ...s, url: `${BASE}apps/${slug}/${s.src}` }))

// "50K+" -> 50000, used for sorting and totals.
export const downloadsNum = (d) => {
  if (!d) return 0
  const m = d.replace(/[+,]/g, '').match(/([\d.]+)\s*([KMB])?/i)
  if (!m) return 0
  return parseFloat(m[1]) * ({ K: 1e3, M: 1e6, B: 1e9 }[m[2]?.toUpperCase()] || 1)
}

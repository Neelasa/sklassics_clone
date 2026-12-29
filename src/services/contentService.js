import {
  AI_PROJECTS,
  WORKS,
  WEBS_DESIGNS,
  WEDDING_PLATFORMS,
  PROFILES,
  FOOTER_STATS,
} from '../data/projectsData'

// Group projects by category key
const groupByCategory = (projects) => {
  const groups = {
    ai: [],
    works: [],
    'web-designs': [],
    wedding: [],
    profiles: [],
  }

  projects.forEach((p) => {
    const cat = (p.category || '').toLowerCase()
    if (cat === 'saaS' || (p.id && p.id.includes('ai'))) groups.ai.push(p)
    else if (cat === 'web-app' || cat === 'dashboard' || cat === 'mobile-web' || (p.id && p.id.includes('hostel'))) groups.works.push(p)
    else if (cat === 'saas' || cat === 'restaurant' || (p.id && p.id.includes('restaurant'))) groups['web-designs'].push(p)
    else if (cat === 'wedding' || (p.id && p.id.includes('wedding'))) groups.wedding.push(p)
    else if (cat === 'student' || cat === 'developer' || cat === 'designer' || cat === 'fullstack' || cat === 'doctor' || cat === 'marketing' || cat === 'software-engineer') groups.profiles.push(p)
  })

  return groups
}

// Initial grouped data from local fallbacks
const initialGrouped = groupByCategory([...AI_PROJECTS, ...WORKS, ...WEBS_DESIGNS, ...WEDDING_PLATFORMS, ...PROFILES])
const initialStats = [...FOOTER_STATS]

// Module-level cache + in-flight promise to avoid duplicate fetches
let cachedProjects = initialGrouped
let cachedStats = initialStats
let inFlightPromise = null

export const useContent = () => {
  // Return cached data immediately — zero layout flash
  // Use direct variable assignment (not array destructuring) to avoid
  // TypeError when window.__INITIAL_PROJECTS__ is undefined on first load
  const projects = typeof window !== 'undefined'
    ? window.__INITIAL_PROJECTS__ ?? cachedProjects
    : cachedProjects
  const stats = typeof window !== 'undefined'
    ? window.__INITIAL_STATS__ ?? cachedStats
    : cachedStats

  // If API URL is configured and no in-flight fetch, start one
  if (typeof window !== 'undefined' && import.meta.env.VITE_PROJECTS_API_URL && !inFlightPromise) {
    inFlightPromise = (async () => {
      let timeout
      try {
        const abort = new AbortController()
        timeout = setTimeout(() => abort.abort(), 5000)

        const res = await fetch(import.meta.env.VITE_PROJECTS_API_URL, {
          signal: abort.signal,
        })
        if (!res.ok) throw new Error('Network response was not ok')
        const data = await res.json()

        // Merge/replace: only update if data is present
        if (data.projects) {
          const grouped = groupByCategory(data.projects)
          cachedProjects = grouped
          window.__INITIAL_PROJECTS__ = grouped
        }
        if (Array.isArray(data.stats)) {
          cachedStats = data.stats
          window.__INITIAL_STATS__ = data.stats
        }
      } catch (e) {
        // Fail silently back to local data
      } finally {
        if (timeout) clearTimeout(timeout)
        inFlightPromise = null // allow next fetch
      }
    })()
  }

  return { projects, stats }
}
import type { AnalyzeReport, Profile, ReportStatus } from '../api/types'

export type HistoryItem = {
  id: string
  url: string
  profile: Profile
  status: ReportStatus
  timestamp: string
  durationMs: number
}

const STORAGE_KEY = 'site-analyzer-history'
const MAX_ITEMS = 10

export function getHistory(): HistoryItem[] {
  if (typeof window === 'undefined') {
    return []
  }
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    return []
  }
  try {
    const parsed = JSON.parse(raw) as HistoryItem[]
    if (!Array.isArray(parsed)) {
      return []
    }
    return parsed.slice(0, MAX_ITEMS)
  } catch {
    return []
  }
}

export function saveHistory(items: HistoryItem[]) {
  if (typeof window === 'undefined') {
    return
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, MAX_ITEMS)))
}

export function addHistoryItem(report: AnalyzeReport, profile: Profile): HistoryItem[] {
  const next: HistoryItem = {
    id: `${report.timestamp}-${Math.random().toString(36).slice(2, 8)}`,
    url: report.url,
    profile,
    status: report.status,
    timestamp: report.timestamp,
    durationMs: report.durationMs,
  }
  const existing = getHistory()
  const updated = [next, ...existing].slice(0, MAX_ITEMS)
  saveHistory(updated)
  return updated
}


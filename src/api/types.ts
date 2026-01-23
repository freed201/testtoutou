export type Profile = 'quick' | 'standard' | 'full'

export type IncludeOptions = {
  seo: boolean
  perf: boolean
  a11y: boolean
  links: boolean
}

export type ReportStatus = 'OK' | 'WARN' | 'FAIL'

export type SeoReport = {
  title: string
  metaDescription: string | null
  h1Count: number
  canonical: boolean
  robots: string
  sitemapFound: boolean
}

export type PerformanceReport = {
  ttfbMs: number
  lcpMs: number
  cls: number
  score: number
}

export type AccessibilityIssue = {
  id: string
  severity: 'low' | 'medium' | 'high'
  message: string
}

export type AccessibilityReport = {
  score: number
  issues: AccessibilityIssue[]
}

export type LinkReport = {
  internalCount: number
  externalCount: number
  broken: { url: string; status: number }[]
}

export type Recommendation = {
  priority: 'P0' | 'P1' | 'P2'
  message: string
}

export type AnalyzeReport = {
  url: string
  timestamp: string
  durationMs: number
  status: ReportStatus
  seo?: SeoReport
  performance?: PerformanceReport
  accessibility?: AccessibilityReport
  links?: LinkReport
  recommendations: Recommendation[]
}

export type AnalyzeRequest = {
  url: string
  profile: Profile
  include: IncludeOptions
}

export type ApiError = {
  code: 'INVALID_URL' | 'SERVER_ERROR' | 'TIMEOUT'
  message: string
  details?: string
}


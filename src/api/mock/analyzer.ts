import type {
  AnalyzeReport,
  AnalyzeRequest,
  ApiError,
  Recommendation,
} from '../types'
import { validateUrl } from '../../utils/validateUrl'

export const PROFILE_DELAYS_MS: Record<AnalyzeRequest['profile'], number> = {
  quick: 600,
  standard: 1200,
  full: 2000,
}

function buildRecommendations(report: AnalyzeReport): Recommendation[] {
  const recs: Recommendation[] = []
  if (report.seo && !report.seo.metaDescription) {
    recs.push({
      priority: 'P1',
      message: 'Ajouter une meta description pour améliorer le CTR.',
    })
  }
  if (report.performance && report.performance.score < 75) {
    recs.push({
      priority: 'P0',
      message: 'Optimiser les images et activer la compression serveur.',
    })
  }
  if (report.accessibility && report.accessibility.score < 80) {
    recs.push({
      priority: 'P1',
      message: 'Corriger les contrastes faibles et les labels manquants.',
    })
  }
  if (report.links && report.links.broken.length > 0) {
    recs.push({
      priority: 'P2',
      message: 'Réparer les liens cassés pour réduire les erreurs 404.',
    })
  }
  if (recs.length === 0) {
    recs.push({
      priority: 'P2',
      message: 'Continuer le suivi régulier des indicateurs clés.',
    })
  }
  return recs
}

function computeStatus(report: AnalyzeReport): AnalyzeReport['status'] {
  const hasWarnings =
    (report.seo && !report.seo.metaDescription) ||
    (report.links && report.links.broken.length > 0) ||
    (report.performance && report.performance.score < 70) ||
    (report.accessibility && report.accessibility.score < 75)
  return hasWarnings ? 'WARN' : 'OK'
}

export function analyzeMock(request: AnalyzeRequest): Promise<AnalyzeReport> {
  const validation = validateUrl(request.url)
  if (!validation.valid) {
    return Promise.reject<ApiError>({
      code: 'INVALID_URL',
      message: validation.error ?? "L'URL est invalide.",
    })
  }

  const delay = PROFILE_DELAYS_MS[request.profile]
  const isTimeout = request.url.toLowerCase().includes('timeout')
  const isWarn = request.url.toLowerCase().includes('warn')
  const isInvalidHost = request.url.toLowerCase().includes('invalid')

  return new Promise<AnalyzeReport>((resolve, reject) => {
    if (isInvalidHost) {
      window.setTimeout(() => {
        reject({
          code: 'INVALID_URL',
          message: 'URL invalide pour cet analyseur.',
          details: 'Le domaine indiqué est rejeté par la validation serveur.',
        } satisfies ApiError)
      }, 200)
      return
    }

    if (isTimeout) {
      window.setTimeout(() => {
        reject({
          code: 'TIMEOUT',
          message: 'Délai dépassé.',
          details: `Aucune réponse après ${delay} ms.`,
        } satisfies ApiError)
      }, delay)
      return
    }

    const shouldFail = request.profile === 'full' && Math.random() < 0.1
    window.setTimeout(() => {
      if (shouldFail) {
        reject({
          code: 'SERVER_ERROR',
          message: 'Erreur interne du service.',
          details: 'Un incident temporaire est survenu.',
        } satisfies ApiError)
        return
      }

      const timestamp = new Date().toISOString()
      const baseReport: AnalyzeReport = {
        url: request.url,
        timestamp,
        durationMs: delay,
        status: 'OK',
        recommendations: [],
      }

      if (request.include.seo) {
        baseReport.seo = {
          title: 'Example Domain',
          metaDescription: isWarn ? null : 'A short, accurate description of the page.',
          h1Count: 1,
          canonical: true,
          robots: 'index,follow',
          sitemapFound: true,
        }
      }

      if (request.include.perf) {
        baseReport.performance = {
          ttfbMs: request.profile === 'quick' ? 210 : 320,
          lcpMs: request.profile === 'full' ? 2100 : 1700,
          cls: request.profile === 'full' ? 0.08 : 0.04,
          score: request.profile === 'full' ? 68 : 82,
        }
      }

      if (request.include.a11y) {
        baseReport.accessibility = {
          score: request.profile === 'quick' ? 88 : 74,
          issues:
            request.profile === 'quick'
              ? []
              : [
                  {
                    id: 'color-contrast',
                    severity: 'medium',
                    message: 'Contraste insuffisant sur le bouton principal.',
                  },
                  {
                    id: 'aria-label',
                    severity: 'high',
                    message: 'Champ de recherche sans label associé.',
                  },
                ],
        }
      }

      if (request.include.links) {
        baseReport.links = {
          internalCount: request.profile === 'quick' ? 18 : 42,
          externalCount: request.profile === 'quick' ? 6 : 14,
          broken: isWarn
            ? [
                { url: 'https://example.com/broken', status: 404 },
                { url: 'https://example.com/old', status: 410 },
              ]
            : [],
        }
      }

      baseReport.status = computeStatus(baseReport)
      baseReport.recommendations = buildRecommendations(baseReport)
      resolve(baseReport)
    }, delay)
  })
}

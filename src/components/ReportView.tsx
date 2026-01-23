import type { AnalyzeReport } from '../api/types'

type ReportViewProps = {
  report: AnalyzeReport
}

export function ReportView({ report }: ReportViewProps) {
  return (
    <section className="report" aria-label="Rapport d'analyse">
      <h2>Rapport</h2>
      <div className="report-grid">
        <article className="card">
          <h3>Infos générales</h3>
          <dl>
            <div>
              <dt>URL</dt>
              <dd>{report.url}</dd>
            </div>
            <div>
              <dt>Horodatage</dt>
              <dd>{new Date(report.timestamp).toLocaleString()}</dd>
            </div>
            <div>
              <dt>Durée</dt>
              <dd>{report.durationMs} ms</dd>
            </div>
            <div>
              <dt>Statut</dt>
              <dd>
                <span className={`status status-${report.status.toLowerCase()}`}>
                  {report.status}
                </span>
              </dd>
            </div>
          </dl>
        </article>

        {report.seo ? (
          <article className="card">
            <h3>SEO</h3>
            <dl>
              <div>
                <dt>Title</dt>
                <dd>{report.seo.title}</dd>
              </div>
              <div>
                <dt>Meta description</dt>
                <dd>{report.seo.metaDescription ?? 'Absente'}</dd>
              </div>
              <div>
                <dt>H1</dt>
                <dd>{report.seo.h1Count}</dd>
              </div>
              <div>
                <dt>Canonical</dt>
                <dd>{report.seo.canonical ? 'Oui' : 'Non'}</dd>
              </div>
              <div>
                <dt>Robots</dt>
                <dd>{report.seo.robots}</dd>
              </div>
              <div>
                <dt>Sitemap trouvé</dt>
                <dd>{report.seo.sitemapFound ? 'Oui' : 'Non'}</dd>
              </div>
            </dl>
          </article>
        ) : null}

        {report.performance ? (
          <article className="card">
            <h3>Performance</h3>
            <dl>
              <div>
                <dt>TTFB</dt>
                <dd>{report.performance.ttfbMs} ms</dd>
              </div>
              <div>
                <dt>LCP</dt>
                <dd>{report.performance.lcpMs} ms</dd>
              </div>
              <div>
                <dt>CLS</dt>
                <dd>{report.performance.cls.toFixed(2)}</dd>
              </div>
              <div>
                <dt>Score</dt>
                <dd>{report.performance.score}/100</dd>
              </div>
            </dl>
          </article>
        ) : null}

        {report.accessibility ? (
          <article className="card">
            <h3>Accessibilité</h3>
            <p className="score">{report.accessibility.score}/100</p>
            {report.accessibility.issues.length === 0 ? (
              <p>Aucun problème critique détecté.</p>
            ) : (
              <ul>
                {report.accessibility.issues.map((issue) => (
                  <li key={issue.id}>
                    <strong>{issue.severity.toUpperCase()}</strong> — {issue.message}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ) : null}

        {report.links ? (
          <article className="card">
            <h3>Liens</h3>
            <dl>
              <div>
                <dt>Internes</dt>
                <dd>{report.links.internalCount}</dd>
              </div>
              <div>
                <dt>Externes</dt>
                <dd>{report.links.externalCount}</dd>
              </div>
            </dl>
            {report.links.broken.length > 0 ? (
              <ul>
                {report.links.broken.map((link) => (
                  <li key={link.url}>
                    {link.url} — {link.status}
                  </li>
                ))}
              </ul>
            ) : (
              <p>Aucun lien cassé détecté.</p>
            )}
          </article>
        ) : null}

        <article className="card">
          <h3>Recommandations</h3>
          <ul>
            {report.recommendations.map((rec, index) => (
              <li key={`${rec.priority}-${index}`}>
                <span className={`priority priority-${rec.priority.toLowerCase()}`}>
                  {rec.priority}
                </span>{' '}
                {rec.message}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}


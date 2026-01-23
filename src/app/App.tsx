import { useMemo, useState } from 'react'
import { analyzeSite } from '../api/client'
import type { AnalyzeReport, ApiError, IncludeOptions, Profile } from '../api/types'
import { ErrorBox } from '../components/ErrorBox'
import { HistoryList } from '../components/HistoryList'
import { OptionsPanel } from '../components/OptionsPanel'
import { ReportView } from '../components/ReportView'
import { UrlForm } from '../components/UrlForm'
import { getHistory, addHistoryItem, type HistoryItem } from '../utils/storage'
import { validateUrl } from '../utils/validateUrl'
import './App.css'

type ViewState = 'idle' | 'loading' | 'success' | 'error'

const defaultInclude: IncludeOptions = {
  seo: true,
  perf: true,
  a11y: true,
  links: true,
}

export default function App() {
  const [url, setUrl] = useState('')
  const [profile, setProfile] = useState<Profile>('standard')
  const [include, setInclude] = useState<IncludeOptions>(defaultInclude)
  const [status, setStatus] = useState<ViewState>('idle')
  const [report, setReport] = useState<AnalyzeReport | null>(null)
  const [error, setError] = useState<ApiError | null>(null)
  const [history, setHistory] = useState<HistoryItem[]>(() => getHistory())
  const [touched, setTouched] = useState(false)

  const validationError = useMemo(() => {
    const validation = validateUrl(url)
    if (!url.trim()) {
      return touched ? validation.error : undefined
    }
    return validation.valid ? undefined : validation.error
  }, [touched, url])

  const isLoading = status === 'loading'
  const isSubmitDisabled = isLoading || !validateUrl(url).valid

  const handleAnalyze = async () => {
    setTouched(true)
    if (validationError) {
      return
    }
    setStatus('loading')
    setError(null)
    setReport(null)
    try {
      const result = await analyzeSite({ url, profile, include })
      setReport(result)
      setStatus('success')
      setHistory(addHistoryItem(result, profile))
    } catch (err) {
      setStatus('error')
      setError(err as ApiError)
    }
  }

  return (
    <div className="app">
      <header>
        <div>
          <p className="eyebrow">testtoutou</p>
          <h1>Site Analyzer</h1>
          <p>Test rapide d'un analyseur de site avec API simulée.</p>
        </div>
      </header>

      <main>
        <UrlForm
          url={url}
          profile={profile}
          validationError={validationError}
          isSubmitDisabled={isSubmitDisabled}
          isLoading={isLoading}
          onUrlChange={(value) => {
            setUrl(value)
            if (!touched) {
              setTouched(true)
            }
          }}
          onProfileChange={setProfile}
          onAnalyze={handleAnalyze}
          onFillExample={() => {
            setUrl('https://example.com')
            setTouched(true)
          }}
        />

        <OptionsPanel include={include} onChange={setInclude} />

        {isLoading ? (
          <section className="card loading-card" aria-live="polite">
            <div className="spinner" aria-hidden="true" />
            <div>
              <p className="loading-title">Analyse en cours…</p>
              <p>Le rapport arrive bientôt.</p>
            </div>
            <div className="progress" role="progressbar" aria-valuetext="Analyse en cours" />
          </section>
        ) : null}

        {status === 'error' && error ? (
          <ErrorBox
            error={error}
            onRetry={error.code === 'TIMEOUT' ? handleAnalyze : undefined}
          />
        ) : null}

        {status === 'success' && report ? <ReportView report={report} /> : null}

        <HistoryList items={history} />
      </main>
    </div>
  )
}

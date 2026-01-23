import type { Profile } from '../api/types'

type UrlFormProps = {
  url: string
  profile: Profile
  validationError?: string
  isSubmitDisabled: boolean
  isLoading: boolean
  onUrlChange: (value: string) => void
  onProfileChange: (profile: Profile) => void
  onAnalyze: () => void
  onFillExample: () => void
}

export function UrlForm({
  url,
  profile,
  validationError,
  isSubmitDisabled,
  isLoading,
  onUrlChange,
  onProfileChange,
  onAnalyze,
  onFillExample,
}: UrlFormProps) {
  return (
    <form
      className="card form-card"
      onSubmit={(event) => {
        event.preventDefault()
        if (!isSubmitDisabled) {
          onAnalyze()
        }
      }}
    >
      <div className="field">
        <label htmlFor="url-input">URL du site</label>
        <input
          id="url-input"
          type="url"
          value={url}
          placeholder="https://example.com"
          onChange={(event) => onUrlChange(event.target.value)}
          aria-invalid={Boolean(validationError)}
          aria-describedby={validationError ? 'url-error' : undefined}
        />
        {validationError ? (
          <p id="url-error" className="error-text" role="alert">
            {validationError}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="profile-select">Profil d'analyse</label>
        <select
          id="profile-select"
          value={profile}
          onChange={(event) => onProfileChange(event.target.value as Profile)}
        >
          <option value="quick">Rapide</option>
          <option value="standard">Standard</option>
          <option value="full">Complet</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" disabled={isSubmitDisabled}>
          {isLoading ? 'Analyse en cours…' : 'Analyser'}
        </button>
        <button type="button" className="secondary" onClick={onFillExample}>
          Charger un exemple
        </button>
      </div>
    </form>
  )
}

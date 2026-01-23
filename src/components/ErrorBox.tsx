import type { ApiError } from '../api/types'

type ErrorBoxProps = {
  error: ApiError
  onRetry?: () => void
}

export function ErrorBox({ error, onRetry }: ErrorBoxProps) {
  return (
    <div className="card error-card" role="alert" aria-live="assertive">
      <div className="error-header">
        <div>
          <h2>Analyse impossible</h2>
          <p>{error.message}</p>
        </div>
        {onRetry ? (
          <button type="button" className="secondary" onClick={onRetry}>
            Relancer
          </button>
        ) : null}
      </div>
      {error.details ? (
        <details>
          <summary>Détail technique</summary>
          <p>{error.details}</p>
        </details>
      ) : null}
    </div>
  )
}


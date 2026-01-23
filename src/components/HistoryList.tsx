import type { HistoryItem } from '../utils/storage'

type HistoryListProps = {
  items: HistoryItem[]
}

export function HistoryList({ items }: HistoryListProps) {
  return (
    <section className="card history-card" aria-label="Historique des analyses">
      <h2>Historique (10 dernières)</h2>
      {items.length === 0 ? (
        <p>Aucune analyse récente.</p>
      ) : (
        <ul className="history-list">
          {items.map((item) => (
            <li key={item.id}>
              <div>
                <strong>{item.url}</strong>
                <span className="history-meta">
                  {new Date(item.timestamp).toLocaleString()} · {item.profile}
                </span>
              </div>
              <div className="history-meta">
                <span className={`status status-${item.status.toLowerCase()}`}>
                  {item.status}
                </span>
                <span>{item.durationMs} ms</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}


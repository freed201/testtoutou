import type { IncludeOptions } from '../api/types'

type OptionsPanelProps = {
  include: IncludeOptions
  onChange: (next: IncludeOptions) => void
}

export function OptionsPanel({ include, onChange }: OptionsPanelProps) {
  return (
    <section className="card options-card" aria-label="Options d'analyse">
      <h2>Options</h2>
      <div className="options-grid">
        <label>
          <input
            type="checkbox"
            checked={include.seo}
            onChange={(event) =>
              onChange({ ...include, seo: event.target.checked })
            }
          />
          Inclure SEO
        </label>
        <label>
          <input
            type="checkbox"
            checked={include.perf}
            onChange={(event) =>
              onChange({ ...include, perf: event.target.checked })
            }
          />
          Inclure Performance
        </label>
        <label>
          <input
            type="checkbox"
            checked={include.a11y}
            onChange={(event) =>
              onChange({ ...include, a11y: event.target.checked })
            }
          />
          Inclure Accessibilité
        </label>
        <label>
          <input
            type="checkbox"
            checked={include.links}
            onChange={(event) =>
              onChange({ ...include, links: event.target.checked })
            }
          />
          Inclure Liens
        </label>
      </div>
    </section>
  )
}


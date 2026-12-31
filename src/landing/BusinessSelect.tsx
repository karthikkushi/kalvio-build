import { CATALOG, CATALOG_GROUPS } from '../data/catalog'
import type { BusinessKey } from '../data/types'

interface Props {
  id: string
  name?: string
  value: string
  onChange: (v: BusinessKey) => void
  required?: boolean
}

export function BusinessSelect({ id, name, value, onChange, required }: Props) {
  return (
    <select id={id} name={name} className="field" value={value} required={required} onChange={(e) => onChange(e.target.value as BusinessKey)}>
      <option value="" disabled>
        Choose one
      </option>
      {CATALOG_GROUPS.map((g) => (
        <optgroup key={g} label={g}>
          {CATALOG.filter((c) => c.group === g).map((c) => (
            <option key={c.key} value={c.key}>
              {c.label}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  )
}

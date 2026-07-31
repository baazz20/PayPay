import type { PaymentField } from './PaymentModal'

interface Props {
  fields: PaymentField[]
  values: Record<string, string>
  errors: Record<string, string>
  onChange: (name: string, value: string) => void
}

export function PaymentForm({ fields, values, errors, onChange }: Props) {
  return (
    <div className="pf">
      {fields.map((f) => (
        <div className="pf-field" key={f.name}>
          <label className="pf-label" htmlFor={`pf-${f.name}`}>
            {f.label}
            {f.required && <span className="pf-required">*</span>}
          </label>

          {f.type === 'select' ? (
            <select
              id={`pf-${f.name}`}
              className={`pf-input ${errors[f.name] ? 'pf-input--error' : ''}`}
              value={values[f.name] ?? ''}
              onChange={(e) => onChange(f.name, e.target.value)}
            >
              <option value="">{f.placeholder}</option>
              {f.options?.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={`pf-${f.name}`}
              className={`pf-input ${errors[f.name] ? 'pf-input--error' : ''}`}
              type={f.type}
              placeholder={f.placeholder}
              value={values[f.name] ?? ''}
              onChange={(e) => onChange(f.name, e.target.value)}
            />
          )}

          {errors[f.name] && <span className="pf-error">{errors[f.name]}</span>}
        </div>
      ))}
    </div>
  )
}

import Text from '../../atoms/Text/Text'
import './FormField.css'

function FormField({ label, hint, error, children }) {
  return (
    <div className="ds-field">
      <label className="ds-field__label">
        <span>{label}</span>
        {children}
      </label>
      {error ? (
        <Text as="span" size="xs" tone="danger" role="alert">
          {error}
        </Text>
      ) : (
        hint && (
          <Text as="span" size="xs" tone="muted">
            {hint}
          </Text>
        )
      )}
    </div>
  )
}

export default FormField

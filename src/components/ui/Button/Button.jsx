/* eslint-disable react/prop-types */
import './Button.css'

function Button({ children = null, variant = 'primary', size = 'md', disabled = false, loading = false, onClick = null, type = 'button' }) {
  return (
    <button
      type={type}
      className={`button button--${variant} button--${size} ${disabled || loading ? 'button--disabled' : ''}`}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading ? <span className="button__loader" /> : children}
    </button>
  )
}

export default Button
/* eslint-disable react/prop-types */
import './ValidationMessage.css'

function ValidationMessage({ message = '', type = 'error' }) {
  if (!message) return null

  return (
    <span className={`validation-message validation-message--${type}`}>
      {message}
    </span>
  )
}

export default ValidationMessage
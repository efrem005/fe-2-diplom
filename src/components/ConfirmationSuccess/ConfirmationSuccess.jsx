import PropTypes from 'prop-types'

function ConfirmationSuccess({ email, onGoHome }) {
  return (
    <div className="confirmation__success">
      <div className="confirmation__success-icon">✓</div>
      <h1 className="confirmation__success-title">Заказ успешно оформлен!</h1>
      <p className="confirmation__success-text">
        Спасибо за покупку! Билеты будут отправлены на ваш email: <strong>{email}</strong>
      </p>
      <button className="confirmation__success-button" onClick={onGoHome}>
        НА ГЛАВНУЮ
      </button>
    </div>
  )
}

ConfirmationSuccess.propTypes = {
  email: PropTypes.string,
  onGoHome: PropTypes.func.isRequired,
}

export default ConfirmationSuccess
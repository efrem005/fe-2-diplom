import PropTypes from 'prop-types'

function CheckoutFooter({ onBack, onNext }) {
  return (
    <div className="checkout__footer">
      <button className="checkout__submit" onClick={onBack}>
        НАЗАД
      </button>
      <button 
        type="submit" 
        className="checkout__submit"
        onClick={onNext}
      >
        ДАЛЕЕ
      </button>
    </div>
  )
}

CheckoutFooter.propTypes = {
  isValid: PropTypes.bool.isRequired,
  onBack: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
}

export default CheckoutFooter
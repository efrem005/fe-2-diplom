import PropTypes from 'prop-types'

function PassengerFormHeader({ passengerNumber, onClose }) {
  return (
    <div className="passenger-form__header">
      <span className="passenger-form__collapse">−</span>
      <span className="passenger-form__title">Пассажир {passengerNumber}</span>
      <button type="button" className="passenger-form__close" onClick={onClose}>
        ×
      </button>
    </div>
  )
}

PassengerFormHeader.propTypes = {
  passengerNumber: PropTypes.number.isRequired,
  onClose: PropTypes.func,
}

export default PassengerFormHeader
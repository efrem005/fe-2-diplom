import PropTypes from 'prop-types'
import PassengerForm from '../PassengerForm/PassengerForm'

function PassengerFormsList({ passengers, onAddPassenger, onPassengerChange, showErrors = false, onValidate = null }) {
  const count = passengers.length > 0 ? passengers.length : 1

  return (
    <div className="checkout__section">
      <h3 className="checkout__section-title">Данные пассажиров</h3>
      {Array.from({ length: count }, (_, i) => (
        <PassengerForm
          key={i}
          passengerNumber={i + 1}
          passenger={passengers[i] || null}
          onChange={onPassengerChange}
          showErrors={showErrors}
          onValidate={onValidate}
        />
      ))}
      <button 
        type="button" 
        className="checkout__add-passenger" 
        onClick={() => onAddPassenger({})}
      >
        + Добавить пассажира
      </button>
    </div>
  )
}

PassengerFormsList.propTypes = {
  passengers: PropTypes.array.isRequired,
  onAddPassenger: PropTypes.func.isRequired,
  onPassengerChange: PropTypes.func.isRequired,
  showErrors: PropTypes.bool,
  onValidate: PropTypes.func,
}

export default PassengerFormsList
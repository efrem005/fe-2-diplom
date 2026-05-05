import PropTypes from 'prop-types'

function PassengerTypeSelect({ value, onChange }) {
  return (
    <div className="passenger-form__type">
      <select
        name="is_adult"
        className="passenger-form__select"
        value={value}
        onChange={onChange}
      >
        <option value={true}>Взрослый</option>
        <option value={false}>Детский</option>
      </select>
    </div>
  )
}

PassengerTypeSelect.propTypes = {
  value: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]).isRequired,
  onChange: PropTypes.func.isRequired,
}

export default PassengerTypeSelect
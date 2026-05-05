import PropTypes from 'prop-types'
import { useCallback, useState } from 'react'
import { DEFAULT_PASSENGER_DATA } from '../../utils/validation'
import DocumentInputs from '../DocumentInputs/DocumentInputs'
import FullNameInputs from '../FullNameInputs/FullNameInputs'
import GenderBirthdayInputs from '../GenderBirthdayInputs/GenderBirthdayInputs'
import PassengerFormActions from '../PassengerFormActions/PassengerFormActions'
import PassengerFormHeader from '../PassengerFormHeader/PassengerFormHeader'
import PassengerTypeSelect from '../PassengerTypeSelect/PassengerTypeSelect'
import './PassengerForm.css'

function PassengerForm({ passengerNumber, passenger = null, onChange = null, showErrors = false }) {
  const data = passenger || DEFAULT_PASSENGER_DATA
  const [touched, setTouched] = useState({})

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target
    let newValue = type === 'checkbox' ? checked : value
    
    if (name === 'is_adult') {
      newValue = value === 'true'
    }
    
    const updated = { ...data, [name]: newValue }
    
    if (onChange) onChange(passengerNumber, updated)
  }, [data, onChange, passengerNumber])

  const handleBlur = (name) => {
    setTouched(prev => ({ ...prev, [name]: true }))
  }

  const handleClose = () => {
    if (onChange) onChange(passengerNumber, null)
  }

  return (
    <div className={`passenger-form ${touched.last_name ? 'passenger-form--touched' : ''}`}>
      <PassengerFormHeader 
        passengerNumber={passengerNumber} 
        onClose={handleClose} 
      />

      <div className="passenger-form__body">
        <PassengerTypeSelect 
          value={data.is_adult} 
          onChange={handleChange} 
        />

        <FullNameInputs 
          data={data}
          showErrors={showErrors}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <GenderBirthdayInputs 
          data={data}
          showErrors={showErrors}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <DocumentInputs 
          data={data}
          showErrors={showErrors}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <PassengerFormActions />
      </div>
    </div>
  )
}

PassengerForm.propTypes = {
  passengerNumber: PropTypes.number.isRequired,
  passenger: PropTypes.shape({
    is_adult: PropTypes.bool,
    first_name: PropTypes.string,
    last_name: PropTypes.string,
    patronymic: PropTypes.string,
    gender: PropTypes.bool,
    birthday: PropTypes.string,
    document_type: PropTypes.string,
    document_series: PropTypes.string,
    document_data: PropTypes.string,
    mobility_restricted: PropTypes.bool,
  }),
  onChange: PropTypes.func,
  showErrors: PropTypes.bool,
}

export default PassengerForm
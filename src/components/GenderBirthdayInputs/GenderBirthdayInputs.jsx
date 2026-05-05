import PropTypes from 'prop-types'

function GenderBirthdayInputs({ data, showErrors = false, onChange, onBlur }) {
  const getBirthdayError = () => {
    if (!showErrors) return null
    
    if (!data.birthday?.trim()) return 'Обязательное поле'
    
    const birthDate = new Date(data.birthday)
    const today = new Date()
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    
    if (data.is_adult === false) {
      if (age >= 18) return 'Ребенок должен быть младше 18 лет'
    } else {
      if (age < 18) return 'Взрослый должен быть старше 18 лет'
    }
    
    return null
  }

  const hasError = (field) => {
    if (!showErrors) return false
    if (field === 'birthday') return !!getBirthdayError()
    return !data[field]?.trim()
  }

  return (
    <div className="passenger-form__row">
      <div className="passenger-form__group">
        <label className="passenger-form__label">Пол</label>
        <div className="passenger-form__gender">
          <button
            type="button"
            className={`passenger-form__gender-btn ${data.gender === true ? 'passenger-form__gender-btn--active' : ''}`}
            onClick={() => onChange({ target: { name: 'gender', value: true, type: 'radio' } })}
          >
            М
          </button>
          <button
            type="button"
            className={`passenger-form__gender-btn ${data.gender === false ? 'passenger-form__gender-btn--active' : ''}`}
            onClick={() => onChange({ target: { name: 'gender', value: false, type: 'radio' } })}
          >
            Ж
          </button>
        </div>
      </div>
      <div className="passenger-form__group">
        <label className="passenger-form__label">Дата рождения</label>
        <input
          type="date"
          name="birthday"
          className={`passenger-form__input ${hasError('birthday') ? 'passenger-form__input--error' : ''}`}
          value={data.birthday || ''}
          onChange={onChange}
          onBlur={() => onBlur('birthday')}
        />
        {getBirthdayError() && (
          <span className="passenger-form__error">{getBirthdayError()}</span>
        )}
      </div>
      <div className="passenger-form__group">
        <label className="passenger-form__checkbox-label">
          <input
            type="checkbox"
            name="mobility_restricted"
            checked={data.mobility_restricted || false}
            onChange={onChange}
          />
          <span>ограниченная подвижность</span>
        </label>
      </div>
    </div>
  )
}

GenderBirthdayInputs.propTypes = {
  data: PropTypes.shape({
    gender: PropTypes.bool,
    birthday: PropTypes.string,
    is_adult: PropTypes.bool,
    mobility_restricted: PropTypes.bool,
  }).isRequired,
  showErrors: PropTypes.bool,
  onChange: PropTypes.func.isRequired,
  onBlur: PropTypes.func.isRequired,
}

export default GenderBirthdayInputs
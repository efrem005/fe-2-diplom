import PropTypes from 'prop-types'

function FullNameInputs({ data, showErrors = false, onChange, onBlur }) {
  const hasError = (field) => showErrors && !data[field]?.trim()

  return (
    <div className="passenger-form__row">
      <div className="passenger-form__group">
        <label className="passenger-form__label">Фамилия</label>
        <input
          type="text"
          name="last_name"
          className={`passenger-form__input ${hasError('last_name') ? 'passenger-form__input--error' : ''}`}
          value={data.last_name || ''}
          onChange={onChange}
          onBlur={() => onBlur('last_name')}
          placeholder="Иванов"
        />
        {hasError('last_name') && (
          <span className="passenger-form__error">Обязательное поле</span>
        )}
      </div>
      <div className="passenger-form__group">
        <label className="passenger-form__label">Имя</label>
        <input
          type="text"
          name="first_name"
          className={`passenger-form__input ${hasError('first_name') ? 'passenger-form__input--error' : ''}`}
          value={data.first_name || ''}
          onChange={onChange}
          onBlur={() => onBlur('first_name')}
          placeholder="Иван"
        />
        {hasError('first_name') && (
          <span className="passenger-form__error">Обязательное поле</span>
        )}
      </div>
      <div className="passenger-form__group">
        <label className="passenger-form__label">Отчество</label>
        <input
          type="text"
          name="patronymic"
          className="passenger-form__input"
          value={data.patronymic || ''}
          onChange={onChange}
          placeholder="Иванович"
        />
      </div>
    </div>
  )
}

FullNameInputs.propTypes = {
  data: PropTypes.shape({
    last_name: PropTypes.string,
    first_name: PropTypes.string,
    patronymic: PropTypes.string,
  }).isRequired,
  showErrors: PropTypes.bool,
  onChange: PropTypes.func.isRequired,
  onBlur: PropTypes.func.isRequired,
}

export default FullNameInputs
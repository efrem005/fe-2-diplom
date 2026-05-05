import PropTypes from 'prop-types'

function BuyerForm({ formData, errors, touched, onChange, onBlur }) {
  return (
    <div className="checkout__section">
      <h3 className="checkout__section-title">Персональные данные</h3>
      <div className="checkout__fields">
        <div className="checkout__group">
          <label htmlFor="last_name" className="checkout__label">Фамилия</label>
          <input
            type="text"
            id="last_name"
            name="last_name"
            className={`checkout__input ${errors.last_name && touched.last_name ? 'checkout__input--error' : ''}`}
            value={formData.last_name}
            onChange={onChange}
            onBlur={() => onBlur('last_name')}
            placeholder="Мартынюк"
          />
          {errors.last_name && touched.last_name && (
            <span className="checkout__error">{errors.last_name}</span>
          )}
        </div>
        <div className="checkout__group">
          <label htmlFor="first_name" className="checkout__label">Имя</label>
          <input
            type="text"
            id="first_name"
            name="first_name"
            className={`checkout__input ${errors.first_name && touched.first_name ? 'checkout__input--error' : ''}`}
            value={formData.first_name}
            onChange={onChange}
            onBlur={() => onBlur('first_name')}
            placeholder="Ирина"
          />
          {errors.first_name && touched.first_name && (
            <span className="checkout__error">{errors.first_name}</span>
          )}
        </div>
        <div className="checkout__group">
          <label htmlFor="patronymic" className="checkout__label">Отчество</label>
          <input
            type="text"
            id="patronymic"
            name="patronymic"
            className="checkout__input"
            value={formData.patronymic}
            onChange={onChange}
            placeholder="Эдуардовна"
          />
        </div>
        <div className="checkout__group">
          <label htmlFor="phone" className="checkout__label">Контактный телефон</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className={`checkout__input ${errors.phone && touched.phone ? 'checkout__input--error' : ''}`}
            value={formData.phone}
            onChange={onChange}
            onBlur={() => onBlur('phone')}
            placeholder="+7 ___ ___ __ __"
          />
          {errors.phone && touched.phone && (
            <span className="checkout__error">{errors.phone}</span>
          )}
        </div>
        <div className="checkout__group">
          <label htmlFor="email" className="checkout__label">E-mail</label>
          <input
            type="email"
            id="email"
            name="email"
            className={`checkout__input ${errors.email && touched.email ? 'checkout__input--error' : ''}`}
            value={formData.email}
            onChange={onChange}
            onBlur={() => onBlur('email')}
            placeholder="inbox@gmail.ru"
          />
          {errors.email && touched.email && (
            <span className="checkout__error">{errors.email}</span>
          )}
        </div>
      </div>
    </div>
  )
}

BuyerForm.propTypes = {
  formData: PropTypes.shape({
    first_name: PropTypes.string,
    last_name: PropTypes.string,
    patronymic: PropTypes.string,
    phone: PropTypes.string,
    email: PropTypes.string,
  }).isRequired,
  errors: PropTypes.object.isRequired,
  touched: PropTypes.object.isRequired,
  onChange: PropTypes.func.isRequired,
  onBlur: PropTypes.func.isRequired,
}

export default BuyerForm
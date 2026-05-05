import PropTypes from 'prop-types'

function PassengersList({ passengers, totalPrice, onEdit }) {
  return (
    <div className="card">
      <div className="card-header">Пассажиры</div>
      <div className="passengers-section">
        <div className="passengers-list">
          {passengers.length > 0 ? (
            passengers.map((passenger, index) => (
              <div className="passenger-card" key={index}>
                <div className="passenger-avatar">
                  <svg width="30" height="30" viewBox="0 0 30 30" fill="white">
                    <circle cx="15" cy="10" r="6"/>
                    <path d="M 5 28 Q 5 18 15 18 Q 25 18 25 28"/>
                  </svg>
                </div>
                <div className="passenger-details">
                  <div className="passenger-type">
                    {passenger.is_adult !== false ? 'Взрослый' : 'Детский'}
                  </div>
                  <div className="passenger-name">
                    {passenger.last_name || ''} {passenger.first_name || ''} {passenger.patronymic || ''}
                  </div>
                  <div className="passenger-info">
                    Пол {passenger.gender === true || passenger.gender === 'true' ? 'мужской' : 'женский'}<br/>
                    Дата рождения {passenger.birthday ? new Date(passenger.birthday).toLocaleDateString('ru-RU') : '—'}<br/>
                    {passenger.document_type === 'паспорт' ? 'Паспорт РФ' : passenger.document_type || 'Документ'} {passenger.document_series || ''} {passenger.document_data || ''}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="passenger-card">
              <div className="passenger-details">
                <div className="passenger-name">Нет данных о пассажирах</div>
              </div>
            </div>
          )}
        </div>

        <div className="passenger-total">
          <div className="total-price">
            Всего <strong>{(totalPrice || 0).toLocaleString('ru-RU')}</strong><span className="total-currency">₽</span>
          </div>
          <button className="btn-change" onClick={onEdit}>
            Изменить
          </button>
        </div>
      </div>
    </div>
  )
}

PassengersList.propTypes = {
  passengers: PropTypes.array.isRequired,
  totalPrice: PropTypes.number,
  onEdit: PropTypes.func.isRequired,
}

export default PassengersList
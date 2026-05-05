import PropTypes from 'prop-types'

function DetailsTrip ({dep, arr, seats, returnSeats, totalPrice}) {

	const formatTime = (timestamp) => {
		if (!timestamp) return '--:--'
		const date = new Date(timestamp * 1000)
		return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
	}
	
	const formatDate = (timestamp) => {
		if (!timestamp) return '--.--.----'
		const date = new Date(timestamp * 1000)
		return date.toLocaleDateString("RU-ru", {
			day: "numeric",
			month: "numeric",
			year: "numeric",
		})      
	}

	const totalSeatsCount = (seats?.length || 0) + (returnSeats?.length || 0)

	return (
		<aside className="checkout__sidebar">
          <h3 className="checkout__sidebar-title">ДЕТАЛИ ПОЕЗДКИ</h3>
          <div className="checkout__trip-summary">
            {dep && (
              <div className="checkout__trip-section">
                <div className="checkout__trip-label">
                  <span className="checkout__trip-arrow">
                    <img src="/fe-2-diplom/img/slider-filter-period-departure.png" alt="imgslider" />
                  </span>  
                  <span>Туда</span>
                  <span>{formatDate(dep.from?.datetime)}</span>
                </div>
                <p className="checkout__trip-info">
                  {dep.train?.name || ''} • {dep.from?.city?.name || ''} → {dep.to?.city?.name || ''}
                </p>
                <p className="checkout__trip-times">
                  {formatTime(dep.from?.datetime)} — {formatTime(dep.to?.datetime)}
                </p>
              </div>
            )}
            {arr?.from?.datetime && (
              <div className="checkout__trip-section">
                <div className="checkout__trip-label">
                  <span className="checkout__trip-arrow">
                    <img src="/fe-2-diplom/img/slider-filter-period-arrival.png" alt="imgslider" />
                  </span>  
                  <span>Обратно</span>
                  <span>{formatDate(arr.from?.datetime)}</span>
                </div>
                <p className="checkout__trip-info">
                  {arr.train?.name || ''} • {arr.from?.city?.name || ''} → {arr.to?.city?.name || ''}
                </p>
                <p className="checkout__trip-times">
                  {formatTime(arr.from?.datetime)} — {formatTime(arr.to?.datetime)}
                </p>
              </div>
            )}
            <div className="checkout__passengers-summary">
              <h4 className="checkout__passengers-label">
                <span className="checkout__passengers-icon">
                  <img src="/fe-2-diplom/img/passengers.png" alt="passengers" />
                </span> Пассажиры
              </h4>
              <p className="checkout__passenger-row">{totalSeatsCount || 1} мест</p>
            </div>
            <div className="checkout__total">
              <span>ИТОГ</span>
              <span className="checkout__total-price">{totalPrice || 0} ₽</span>
            </div>
          </div>
        </aside>
	)
}

DetailsTrip.propTypes = {
  dep: PropTypes.shape({
    from: PropTypes.shape({
      datetime: PropTypes.number,
      city: PropTypes.shape({ name: PropTypes.string }),
    }),
    to: PropTypes.shape({
      datetime: PropTypes.number,
      city: PropTypes.shape({ name: PropTypes.string }),
    }),
    train: PropTypes.shape({ name: PropTypes.string }),
  }),
  arr: PropTypes.shape({
    from: PropTypes.shape({
      datetime: PropTypes.number,
      city: PropTypes.shape({ name: PropTypes.string }),
    }),
    to: PropTypes.shape({
      datetime: PropTypes.number,
      city: PropTypes.shape({ name: PropTypes.string }),
    }),
    train: PropTypes.shape({ name: PropTypes.string }),
  }),
  seats: PropTypes.array,
  returnSeats: PropTypes.array,
  totalPrice: PropTypes.number,
}

export default DetailsTrip
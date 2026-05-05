import PropTypes from 'prop-types'

function RouteDetails({ route, direction = 'departure' }) {
  const formatTime = (timestamp) => {
    if (!timestamp) return '--:--'
    const date = new Date(timestamp * 1000)
    return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
  }

  const formatDuration = (from, to) => {
    if (!from || !to) return '--'
    const diffSeconds = to - from
    const hours = Math.floor(diffSeconds / 3600)
    const minutes = Math.floor((diffSeconds % 3600) / 60)
    return `${hours} ч ${minutes} мин`
  }

  const arrowPath = direction === 'departure' 
    ? "M1 5H19M19 5L14 1M19 5L14 9"
    : "M19 5H1M1 5L6 1M1 5L6 9"

  return (
    <div className="seat-map__route-info train-summary">
      <div className="col col-info">
        <img className="train-icon-circle" src="/fe-2-diplom/img/transit.png" alt="transit" />
        <div className="text-info">
          <div className="train-number">{route.train?.name || ''}</div>
          <div className="route-path">
            {route.from?.city?.name || ''} →<br />
            {route.to?.city?.name || ''}
          </div>
        </div>
      </div>

      <div className="col-departure">
        <div>
          <div className="time">{formatTime(route.from?.datetime)}</div>
          <div className="city">{route.from?.city?.name || ''}</div>
          <div className="station">{route.from?.railway_station_name || ''}</div>
        </div>
      </div>

      <div className="arrow-icon">
        <svg width="20" height="10" viewBox="0 0 20 10" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d={arrowPath} stroke="#ffc107" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <div className="col col-arrival">
        <div className="arrival-text-block">
          <div className="time">{formatTime(route.to?.datetime)}</div>
          <div className="city">{route.to?.city?.name || ''}</div>
          <div className="station">{route.to?.railway_station_name || ''}</div>
        </div>
      </div>

      <div className="col col-duration">
        <div className="clock-icon-wrapper">
          <svg className="clock-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="#ffc107" strokeWidth="2"/>
            <path d="M12 6V12L16 14" stroke="#ffc107" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <div className="duration-text">
          {formatDuration(route.from?.datetime, route.to?.datetime)}
        </div>
      </div>
    </div>
  )
}

RouteDetails.propTypes = {
  route: PropTypes.shape({
    train: PropTypes.shape({ name: PropTypes.string }),
    from: PropTypes.shape({
      datetime: PropTypes.number,
      city: PropTypes.shape({ name: PropTypes.string }),
      railway_station_name: PropTypes.string,
    }),
    to: PropTypes.shape({
      datetime: PropTypes.number,
      city: PropTypes.shape({ name: PropTypes.string }),
      railway_station_name: PropTypes.string,
    }),
  }),
  direction: PropTypes.string,
}

export default RouteDetails
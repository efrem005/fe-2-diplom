import PropTypes from 'prop-types'
import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookingContext } from '../../context/BookingContext'
import './RouteCard.css'

function RouteCard({ route = {} }) {
  const navigate = useNavigate()
  const { setSelectedRoute, setReturnRouteId } = useContext(BookingContext)
  const dep = route.departure || {}
  const arr = route.arrival

  const classMap = {
    first: { label: 'Люкс', countKey: 'first', defaultCount: 15 },
    second: { label: 'Купе', countKey: 'second', defaultCount: 24 },
    third: { label: 'Плацкарт', countKey: 'third', defaultCount: 52 },
    fourth: { label: 'Сидячий', countKey: 'fourth', defaultCount: 88 },
  }

  const formatTime = (timestamp) => {
    if (!timestamp) return '--:--'
    const date = new Date(timestamp * 1000)
    return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
  }

  const formatDuration = (seconds) => {
    if (!seconds) return '--:--'
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    return `${hours} : ${minutes < 10 ? '0' : ''}${minutes}`
  }

  const fromCity = dep.from?.city?.name || ''
  const toCity = dep.to?.city?.name || ''
  const fromStation = dep.from?.railway_station_name || ''
  const toStation = dep.to?.railway_station_name || ''
  const duration = dep.duration || 0
  const priceInfo = dep.price_info || {}
  const trainName = dep.train?.name || '---'

  const classes = []
  Object.entries(classMap).forEach(([key, { label, countKey, defaultCount }]) => {
    if (priceInfo[key]) {
      const count = dep.available_seats_info?.[countKey] || defaultCount
      const price = priceInfo[key].top_price || priceInfo[key].bottom_price
      classes.push({ label, count, price })
    }
  })

  return (
    <div className="route-card">
      <div className="route-card__info">
        <div className="route-card__train-icon">
          <img src="/fe-2-diplom/img/transit.png" alt="transit" />
        </div>
        <div className="route-card__train-number">{trainName}</div>
        <div className="route-card__train-route">
          {fromCity} →<br />{toCity}
        </div>
      </div>
      
      <div className="route-card__time-containe">
        <div className="route-card__schedule">
          <div className="route-card__time-block">
            <span className="route-card__time">{formatTime(dep.from?.datetime)}</span>
            <span className="route-card__city">{fromCity}</span>
            {fromStation && <span className="route-card__station">{fromStation}</span>}
          </div>
          <div className="route-card__arrow-block">
            <span className="route-card__duration">{formatDuration(duration)}</span>
            <span className="route-card__arrow">→</span>
          </div>
          <div className="route-card__time-block">
            <span className="route-card__time">{formatTime(dep.to?.datetime)}</span>
            <span className="route-card__city">{toCity}</span>
            {toStation && <span className="route-card__station">{toStation}</span>}
          </div>
        </div>

        {arr && (
          <div className="route-card__schedule">
          <div className="route-card__time-block">
            <span className="route-card__time">{formatTime(arr.from?.datetime)}</span>
            <span className="route-card__city">{arr.from?.city?.name}</span>
            {arr.from?.railway_station_name && <span className="route-card__station">{arr.from?.railway_station_name}</span>}
          </div>
          <div className="route-card__arrow-block">
            <span className="route-card__duration">{formatDuration(arr.duration)}</span>
            <span className="route-card__arrow">←</span>
          </div>
          <div className="route-card__time-block">
            <span className="route-card__time">{formatTime(arr.to?.datetime)}</span>
            <span className="route-card__city">{arr.to?.city?.name}</span>
            {arr.to?.railway_station_name && <span className="route-card__station">{arr.to?.railway_station_name}</span>}
          </div>
        </div>
        )}
      </div>

      <div className="route-card__classes">
        {classes.map(cls => (
          <div key={cls.label} className="route-card__class-row">
            <span className="route-card__class-name">{cls.label}</span>
            <span className="route-card__class-count">{cls.count}</span>
            <span className="route-card__class-price">от {cls.price} ₽</span>
          </div>
        ))}
        <div className="route-card__features">
          {dep.have_wifi && <span className="route-card__feature">
            <img src="/fe-2-diplom/img/wifi.svg" alt="wifi" />
          </span>}
          {dep.have_air_conditioning && <span className="route-card__feature">
            <img src="/fe-2-diplom/img/conditioner.svg" alt="conditioner" />
          </span>}
          {dep.is_express && <span className="route-card__feature">
            <img src="/fe-2-diplom/img/express.svg" alt="express" />
          </span>}
        </div>
        <button className="route-card__button" onClick={() => {
            setSelectedRoute(route)
            if (arr) {
              setReturnRouteId(arr._id)
            } else {
              setReturnRouteId(null)
            }
            navigate(`/fe-2-diplom/seats/${dep._id}`)
          }}>
          Выбрать места
        </button>
      </div>
    </div>
  )
}

RouteCard.propTypes = {
  route: PropTypes.shape({
    departure: PropTypes.object,
  }),
}

export default RouteCard
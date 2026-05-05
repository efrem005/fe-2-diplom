import PropTypes from 'prop-types'
import { formatTime, formatDuration, COACH_TYPE_NAMES } from '../../utils/validation'

function TrainCard({ dep, arr, hasReturn, allSeatTypes, onChangeSeats }) {
  return (
    <div className="card">
      <div className="card-header">Поезд</div>
      <div className="train-section">
        <div className="train-info">
          <div className="train-icon">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <rect x="8" y="4" width="24" height="32" rx="4" stroke="#333" strokeWidth="2" fill="none"/>
              <rect x="12" y="8" width="16" height="12" rx="2" stroke="#333" strokeWidth="2" fill="none"/>
              <circle cx="14" cy="28" r="2" fill="#333"/>
              <circle cx="26" cy="28" r="2" fill="#333"/>
            </svg>
          </div>
          <div className="train-number">{dep.train?.name || '—'}</div>
          <div className="train-route-info">
            {dep.from?.city?.name || '—'} →<br/>
            {dep.to?.city?.name || '—'}
          </div>
        </div>

        <div className="train-schedule">
          <div className="schedule-row">
            <div className="time-block">
              <div className="time">{formatTime(dep.from?.datetime)}</div>
              <div className="city">{dep.from?.city?.name || '—'}</div>
              <div className="station">{dep.from?.railway_station_name || ''}</div>
            </div>
            <div className="duration">
              {formatDuration(dep.duration)}
              <div className="arrow">→</div>
            </div>
            <div className="time-block" style={{ textAlign: 'right' }}>
              <div className="time">{formatTime(dep.to?.datetime)}</div>
              <div className="city">{dep.to?.city?.name || '—'}</div>
              <div className="station">{dep.to?.railway_station_name || ''}</div>
            </div>
          </div>
          
          {hasReturn && arr?._id && (
            <div className="schedule-row schedule-row--return">
              <div className="time-block">
                <div className="time">{formatTime(arr.from?.datetime)}</div>
                <div className="city">{arr.from?.city?.name || '—'}</div>
                <div className="station">{arr.from?.railway_station_name || ''}</div>
              </div>
              <div className="duration">
                {formatDuration(arr.duration)}
                <div className="arrow">←</div>
              </div>
              <div className="time-block" style={{ textAlign: 'right' }}>
                <div className="time">{formatTime(arr.to?.datetime)}</div>
                <div className="city">{arr.to?.city?.name || '—'}</div>
                <div className="station">{arr.to?.railway_station_name || ''}</div>
              </div>
            </div>
          )}
        </div>

        <div className="train-pricing">
          {Object.entries(allSeatTypes).map(([type, data]) => (
            <div className="price-row" key={type}>
              <div className="price-type">{COACH_TYPE_NAMES[type] || type}</div>
              <div className="seats-left">{data.count}</div>
              <div className="price-label">от</div>
              <div className="price-value">{data.price.toLocaleString('ru-RU')}</div>
              <div className="price-currency">₽</div>
            </div>
          ))}
          <div style={{ textAlign: 'right', marginTop: '16px' }}>
            <button className="btn-change" onClick={onChangeSeats}>
              Изменить
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

TrainCard.propTypes = {
  dep: PropTypes.object.isRequired,
  arr: PropTypes.object,
  hasReturn: PropTypes.bool.isRequired,
  allSeatTypes: PropTypes.object.isRequired,
  onChangeSeats: PropTypes.func.isRequired,
}

export default TrainCard
import PropTypes from 'prop-types'

const COACH_TYPES = {
  fourth: { label: 'Сидячий' },
  third: { label: 'Плацкарт' },
  second: { label: 'Купе' },
  first: { label: 'Люкс' },
}

function CoachSelector({ 
  coaches, 
  activeType, 
  setActiveType, 
  activeIndex, 
  setActiveIndex, 
  filteredCoaches 
}) {
  if (!coaches.length) return null

  return (
    <>
      <div className="seat-map__coach-types">
        {Object.entries(COACH_TYPES).map(([type, { label }]) => {
          const hasType = coaches.some(item => item.coach?.class_type === type)
          if (!hasType) return null
          return (
            <button
              key={type}
              className={`seat-map__coach-type-btn ${activeType === type ? 'seat-map__coach-type-btn--active' : ''}`}
              onClick={() => setActiveType(type)}
            >
              {label}
            </button>
          )
        })}
      </div>

      {filteredCoaches.length > 0 && (
        <div className="seat-map__coach-tabs">
          <span className="seat-map__coach-tabs-label">Вагоны</span>
          {filteredCoaches.map((item, i) => {
            const coachNum = item.coach.name?.replace(/\D/g, '') || item.coach.name
            return (
              <button
                key={item.coach._id}
                className={`seat-map__coach-tab ${i === activeIndex ? 'seat-map__coach-tab--active' : ''}`}
                onClick={() => setActiveIndex(i)}
              >
                {coachNum}
              </button>
            )
          })}
        </div>
      )}
    </>
  )
}

CoachSelector.propTypes = {
  coaches: PropTypes.array.isRequired,
  activeType: PropTypes.string,
  setActiveType: PropTypes.func.isRequired,
  activeIndex: PropTypes.number,
  setActiveIndex: PropTypes.func.isRequired,
  filteredCoaches: PropTypes.array.isRequired,
}

export default CoachSelector
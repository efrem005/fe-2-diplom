import PropTypes from 'prop-types'
import './CoachPreview.css'

function CoachPreview({ coach = { seats: [] } }) {
  const { seats, class_type, name } = coach

  const getCoachTypeLabel = (type) => {
    const labels = {
      1: 'Люкс (СВ)',
      2: 'Купе',
      3: 'Плацкарт',
      4: 'Сидячий',
    }
    return labels[type] || 'Неизвестный тип'
  }

  const getSeatLayout = (type) => {
    switch (type) {
      case 1:
        return 'layout-first-class'
      case 2:
        return 'layout-second-class'
      case 3:
        return 'layout-third-class'
      case 4:
        return 'layout-fourth-class'
      default:
        return 'layout-default'
    }
  }

  return (
    <div className="coach-preview">
      <h3 className="coach-preview__title">Вагон: {getCoachTypeLabel(class_type)}</h3>
      {name && <p className="coach-preview__name">№ {name}</p>}
      <div className={`coach-preview__layout ${getSeatLayout(class_type)}`}>
        {seats?.map(seat => (
          <div
            key={seat.index}
            className={`coach-preview__seat ${seat.available ? 'coach-preview__seat--available' : 'coach-preview__seat--occupied'}`}
            title={`Место ${seat.index}${seat.available ? ' (свободно)' : ' (занято)'}`}
          >
            {seat.index}
          </div>
        ))}
      </div>
      <div className="coach-preview__legend">
        <span className="coach-preview__legend-item coach-preview__legend-item--available">Свободно</span>
        <span className="coach-preview__legend-item coach-preview__legend-item--occupied">Занято</span>
      </div>
    </div>
  )
}

CoachPreview.propTypes = {
  coach: PropTypes.shape({
    seats: PropTypes.arrayOf(
      PropTypes.shape({
        index: PropTypes.number,
        available: PropTypes.bool,
      })
    ),
    class_type: PropTypes.number,
    name: PropTypes.string,
  }),
}

export default CoachPreview

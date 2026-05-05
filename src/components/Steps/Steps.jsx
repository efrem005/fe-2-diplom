import PropTypes from 'prop-types'
import './Steps.css'

const steps = [
  { id: 1, label: 'Билеты' },
  { id: 2, label: 'Пассажиры' },
  { id: 3, label: 'Оплата' },
  { id: 4, label: 'Проверка' },
]

function Steps({ currentStep }) {
  return (
    <div className="steps">
      <div className="steps__container">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={`steps__item ${step.id < currentStep ? 'steps__item--done' : ''} ${step.id === currentStep ? 'steps__item--active' : ''}`}
          >
            <span className="steps__number">{step.id}</span>
            <span className="steps__label">{step.label}</span>
            {index < steps.length - 1 && <div className="steps__arrow" />}
          </div>
        ))}
      </div>
    </div>
  )
}

Steps.propTypes = {
  currentStep: PropTypes.number.isRequired,
}

export default Steps

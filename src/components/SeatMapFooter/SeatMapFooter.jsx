import PropTypes from 'prop-types'

function SeatMapFooter({ selectedCount, returnSelectedCount, hasReturn, onNext, isDisabled }) {
  const isButtonDisabled = selectedCount === 0 && (!hasReturn || returnSelectedCount === 0) || isDisabled

  return (
    <div className="seat-map__footer">
      <button
        className="seat-map__next"
        disabled={isButtonDisabled}
        onClick={onNext}
      >
        ДАЛЕЕ
      </button>
    </div>
  )
}

SeatMapFooter.propTypes = {
  selectedCount: PropTypes.number.isRequired,
  returnSelectedCount: PropTypes.number.isRequired,
  hasReturn: PropTypes.bool.isRequired,
  onNext: PropTypes.func.isRequired,
  isDisabled: PropTypes.bool,
}

export default SeatMapFooter
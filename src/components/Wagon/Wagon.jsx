import PropTypes from 'prop-types'

const LAYOUTS = {
  first: [[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]],
  second: [[2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32], [1,3,5,7,9,11,13,15,17,19,21,23,25,27,29,31]],
  third: [[2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32], [1,3,5,7,9,11,13,15,17,19,21,23,25,27,29,31], [33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48]],
  fourth: [[2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32], [1,3,5,7,9,11,13,15,17,19,21,23,25,27,29,31], [34,36,38,40,42,44,46,48,50,52,54,56,58,60], [33,35,37,39,41,43,45,47,49,51,53,55,57,59,61,62]],
}

function Wagon({ 
  coach, 
  coachItem, 
  activeType, 
  selectedSeats, 
  services, 
  onToggleSeat, 
  onToggleService, 
  onCalcTotal 
}) {
  if (!coach) return null

  const seatsList = LAYOUTS[activeType] || []
  
  const seatsMap = {}
  if (coachItem?.seats) {
    coachItem.seats.forEach(s => { seatsMap[Number(s.index)] = s })
  }

  const getSeatClass = (seat) => {
    if (!seat?.available) return 'seat--occupied'
    const isSelected = selectedSeats.some(
      s => s.seat_number === Number(seat.index) && s.coach_id === coach._id
    )
    if (isSelected) return 'seat--selected'
    return 'seat--free'
  }

  const handleSeatClick = (num, seat) => {
    if (seat && seat.available) {
      onToggleSeat(num)
    }
  }

  return (
    <div className="seat-map__wagon">
      <div className="seat-map__wagon-info">
        <div className="seat-map__wagon-number">
          <span className="seat-map__wagon-label">Вагон</span>
          <span className="seat-map__wagon-value">{coach.name.replace(/\D/g, '')}</span>
        </div>
        
        <div className="seat-map__wagon-info-block">
          <div>
            <span className="seat-map__wagon-info-label">Места</span>
            <span className="seat-map__wagon-info-value">{coachItem.seats?.length || 0}</span>
          </div>
          
          {activeType === 'first' ? (
            <div>
              <span className="seat-map__wagon-info-label">Цена</span>
              <span className="seat-map__wagon-info-value">{coach.bottom_price || 0} ₽</span>
            </div>
          ) : activeType === 'fourth' ? (
            <div>
              <span className="seat-map__wagon-info-label">Цена</span>
              <span className="seat-map__wagon-info-value">{coach.bottom_price || coach.top_price || 0} ₽</span>
            </div>
          ) : (
            <>
              <div>
                <span className="seat-map__wagon-info-label">Верх</span>
                <span className="seat-map__wagon-info-value">{coach.top_price || 0} ₽</span>
              </div>
              <div>
                <span className="seat-map__wagon-info-label">Низ</span>
                <span className="seat-map__wagon-info-value">{coach.bottom_price || 0} ₽</span>
              </div>
              {coach.side_price != 0 && (
                <div>
                  <span className="seat-map__wagon-info-label">Бок</span>
                  <span className="seat-map__wagon-info-value">{coach.side_price || 0} ₽</span>
                </div>
              )}
            </>
          )}
        </div>
        
        <div className="seat-map__wagon-services">
          {coach.have_wifi && (
            <button
              type="button"
              className={`seat-map__wagon-service-btn ${services.wifi ? 'seat-map__wagon-service-btn--active' : ''}`}
              onClick={() => onToggleService('wifi')}
              title="Wi-Fi"
            >
              <img src="/fe-2-diplom/img/wifi.svg" alt="Wi-Fi" />
            </button>
          )}
          {(!coach.is_linens_included && coach.class_type !== 'fourth') && (
            <button
              type="button"
              className={`seat-map__wagon-service-btn ${services.linens ? 'seat-map__wagon-service-btn--active' : ''}`}
              onClick={() => onToggleService('linens')}
              title="Бельё"
            >
              <img src="/fe-2-diplom/img/linens.svg" alt="Бельё" />
            </button>
          )}
          {coach.have_air_conditioning && (
            <span className="seat-map__wagon-service-included" title="Кондиционер есть">
              <img src="/fe-2-diplom/img/conditioner.svg" alt="Кондиционер" />
            </span>
          )}
          {coach.is_linens_included && (
            <span className="seat-map__wagon-service-included" title="Бельё включено">
              <img src="/fe-2-diplom/img/linens.svg" alt="Бельё включено" />
            </span>
          )}
        </div>
      </div>

      <div className="seat-map__wagon-body">
        <div className="seat-map__wagon-header">
          <img src="/fe-2-diplom/img/wagon-header.png" alt="Начало вагона" />
        </div>
        <table className="seat-map__wagon-table">
          <tbody>
            {seatsList.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map(num => {
                  const seat = seatsMap[num]
                  return (
                    <td key={num}>
                      <button
                        className={`seat-map__seat ${getSeatClass(seat)}`}
                        disabled={!seat?.available}
                        onClick={() => handleSeatClick(num, seat)}
                      >
                        {num}
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="seat-map__wagon-footer">
          <img src="/fe-2-diplom/img/wagon-footer.png" alt="Конец вагона" />
        </div>
      </div>

      <div className="seat-map__legend--footer">
        <div className="seat-map__legend">
          <span className="seat-map__legend-item seat-map__legend-item--free">Свободно</span>
          <span className="seat-map__legend-item seat-map__legend-item--selected">Выбрано</span>
          <span className="seat-map__legend-item seat-map__legend-item--occupied">Занято</span>
        </div>
        <div>
          {selectedSeats.length > 0 && (
            <span className="seat-map__total">
              {selectedSeats.length} мест — {onCalcTotal(selectedSeats).toLocaleString('ru-RU')} ₽
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

Wagon.propTypes = {
  coach: PropTypes.object,
  coachItem: PropTypes.object,
  activeType: PropTypes.string,
  selectedSeats: PropTypes.array,
  services: PropTypes.object,
  onToggleSeat: PropTypes.func.isRequired,
  onToggleService: PropTypes.func.isRequired,
  onCalcTotal: PropTypes.func.isRequired,
}

export default Wagon
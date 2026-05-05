import PropTypes from 'prop-types'
import { useMemo } from 'react'
import CoachSelector from '../CoachSelector/CoachSelector'
import RouteDetails from '../RouteDetails/RouteDetails'
import Wagon from '../Wagon/Wagon'

function SeatMapDirection({
  route,
  direction,
  coaches,
  activeType,
  setActiveType,
  activeIndex,
  setActiveIndex,
  selectedSeats,
  setSelectedSeats,
  services,
  setServices,
  coach,
  onBack,
}) {
  const filteredCoaches = useMemo(() => {
    if (!activeType || !coaches.length) return []
    return coaches.filter(item => item.coach?.class_type === activeType)
  }, [coaches, activeType])

  const coachItem = filteredCoaches[activeIndex]

  const toggleSeat = (seatNumber) => {
    if (!coach) return
    setSelectedSeats(prev => {
      const exists = prev.find(s => s.seat_number === seatNumber && s.coach_id === coach._id)
      if (exists) {
        return prev.filter(s => !(s.seat_number === seatNumber && s.coach_id === coach._id))
      }
      return [...prev, {
        coach_id: coach._id,
        seat_number: seatNumber,
        coach_type: coach.class_type,
        price: coach.bottom_price || coach.top_price || 0,
      }]
    })
  }

  const toggleService = (service) => {
    setServices(prev => ({ ...prev, [service]: !prev[service] }))
  }

  const calcTotal = (seatsList) => {
    // Фильтруем только места из текущего вагона
    const currentCoachSeats = seatsList.filter(s => s.coach_id === coach?._id)
    if (!currentCoachSeats.length) return 0
    
    const total = currentCoachSeats.reduce((sum, seat) => {
      return sum + (seat.price || 0)
    }, 0)

    let servicesCost = 0
    if (services.linens && !coach?.is_linens_included) servicesCost += (coach?.linens_price || 0) * currentCoachSeats.length
    if (services.wifi && coach?.have_wifi) servicesCost += (coach?.wifi_price || 0) * currentCoachSeats.length
    return total + servicesCost
  }

  const directionKey = direction === 'departure' ? 'departure' : 'arrival'
  const imageSrc = direction === 'departure' 
    ? '/fe-2-diplom/img/slider-filter-period-departure.png'
    : '/fe-2-diplom/img/slider-filter-period-arrival.png'

  return (
    <div className={`seat-map__direction ${direction === 'return' ? 'seat-map__direction--return' : ''}`}>
      <div className="seat-map__header">
        <img src={imageSrc} alt="imgslider" />
        <button className="seat-map__back-btn" onClick={onBack}>
          ← Выбрать другой поезд
        </button>
      </div>

      <RouteDetails 
        route={route} 
        direction={directionKey} 
      />
      
      <CoachSelector
        coaches={coaches}
        activeType={activeType}
        setActiveType={setActiveType}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
        filteredCoaches={filteredCoaches}
      />
      
      <Wagon
        coach={coach}
        coachItem={coachItem}
        activeType={activeType}
        selectedSeats={selectedSeats}
        services={services}
        onToggleSeat={toggleSeat}
        onToggleService={toggleService}
        onCalcTotal={calcTotal}
      />
    </div>
  )
}

SeatMapDirection.propTypes = {
  route: PropTypes.object.isRequired,
  direction: PropTypes.string.isRequired,
  coaches: PropTypes.array.isRequired,
  activeType: PropTypes.string,
  setActiveType: PropTypes.func.isRequired,
  activeIndex: PropTypes.number,
  setActiveIndex: PropTypes.func.isRequired,
  selectedSeats: PropTypes.array.isRequired,
  setSelectedSeats: PropTypes.func.isRequired,
  services: PropTypes.object.isRequired,
  setServices: PropTypes.func.isRequired,
  coach: PropTypes.object,
  onBack: PropTypes.func,
}

export default SeatMapDirection
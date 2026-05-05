import { useEffect, useCallback } from 'react'

export function useTotalPrice(
  selectedSeats,
  selectedReturnSeats,
  depCoaches,
  depServices,
  retCoaches,
  retServices,
  hasReturn,
  setTotalPrice
) {
  const getCoachBySeat = useCallback((seat, coaches) => {
    return coaches.find(c => c.coach?._id === seat.coach_id)?.coach
  }, [])

  const calculateTotal = useCallback((seats, coaches, services) => {
    if (!coaches.length) return 0

    const total = seats.reduce((sum, seat) => {
      if (seat.price) return sum + seat.price

      const coach = getCoachBySeat(seat, coaches)
      if (!coach) return sum

      let price = coach?.bottom_price || coach?.top_price || 0
      const num = Number(seat.seat_number)

      if (coach?.class_type === 'first') price = coach.bottom_price || 0
      else if (coach?.class_type === 'fourth') price = coach.bottom_price || coach.top_price || 0
      else if (coach?.class_type === 'third' && num >= 33) price = coach.side_price || coach.bottom_price || 0
      else if (num % 2 === 0) price = coach?.top_price || coach?.bottom_price || 0
      else price = coach?.bottom_price || coach?.top_price || 0

      return sum + price
    }, 0)

    let servicesCost = 0
    const firstSeat = seats[0]
    if (firstSeat) {
      const coach = getCoachBySeat(firstSeat, coaches)
      if (coach) {
        if (services?.linens && !coach?.is_linens_included) servicesCost += (coach?.linens_price || 0) * seats.length
        if (services?.wifi && coach?.have_wifi) servicesCost += (coach?.wifi_price || 0) * seats.length
      }
    }
    return total + servicesCost
  }, [getCoachBySeat])

  useEffect(() => {
    const depTotal = calculateTotal(selectedSeats, depCoaches, depServices)
    const retTotal = hasReturn 
      ? calculateTotal(selectedReturnSeats, retCoaches, retServices) 
      : 0
    
    setTotalPrice(depTotal + retTotal)
  }, [selectedSeats, selectedReturnSeats, depCoaches, depServices, retCoaches, retServices, hasReturn, setTotalPrice, calculateTotal])
}

export function getActiveCoach(coaches, activeType, activeIndex) {
  if (!coaches.length || !activeType) return null
  const filtered = coaches.filter(item => item.coach?.class_type === activeType)
  return filtered[activeIndex]?.coach || null
}
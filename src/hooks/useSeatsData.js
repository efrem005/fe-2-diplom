import { useState, useEffect, useContext, useCallback } from 'react'
import { getSeats } from '../services/api'
import { BookingContext } from '../context/BookingContext'

export function useSeatsData(routeId, filters) {
  const { setLoading } = useContext(BookingContext)
  
  const [coaches, setCoaches] = useState([])
  const [activeCoachType, setActiveCoachType] = useState(null)
  const [activeCoachIndex, setActiveCoachIndex] = useState(0)

  const loadSeats = useCallback(() => {
    if (!routeId) return

    setLoading(prev => ({ ...prev, seats: true }))

    const params = {
      have_first_class: filters?.have_first_class || undefined,
      have_second_class: filters?.have_second_class || undefined,
      have_third_class: filters?.have_third_class || undefined,
      have_fourth_class: filters?.have_fourth_class || undefined,
      have_wifi: filters?.have_wifi || undefined,
      have_air_conditioning: filters?.have_air_conditioning || undefined,
      is_express: filters?.is_express || undefined,
    }

    getSeats(routeId, params)
      .then(data => {
        const dataArr = data || []
        setCoaches(dataArr)
        if (dataArr.length > 0 && dataArr[0].coach?.class_type) {
          setActiveCoachType(dataArr[0].coach.class_type)
        }
        setLoading(prev => ({ ...prev, seats: false }))
      })
      .catch(() => {
        setLoading(prev => ({ ...prev, seats: false }))
      })
  }, [routeId, filters, setLoading])

  useEffect(() => {
    loadSeats()
  }, [loadSeats])

  return {
    coaches,
    activeCoachType,
    setActiveCoachType,
    activeCoachIndex,
    setActiveCoachIndex,
    refetch: loadSeats,
  }
}
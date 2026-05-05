import { useState, useContext, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { createOrder } from '../services/api'
import { BookingContext } from '../context/BookingContext'
import { validateBuyerForm } from '../utils/validation'

export function useOrderCreation() {
  const navigate = useNavigate()
  const {
    setBuyerData,
    selectedRoute,
    selectedSeats,
    selectedReturnSeats,
    returnRouteId,
    passengers,
    paymentMethod,
  } = useContext(BookingContext)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const dep = selectedRoute?.departure || {}
  const arr = selectedRoute?.arrival || {}
  const hasReturn = !!returnRouteId
  const seats = selectedSeats || []
  const returnSeats = hasReturn ? selectedReturnSeats : []

  const buildSeatsData = useCallback((seatList, directionRouteData) => {
    return seatList.map((seat, index) => {
      const passenger = passengers[index] || {}
      const isSeatObject = typeof seat === 'object' && seat !== null

      return {
        coach_id: isSeatObject ? seat.coach_id : (directionRouteData?._id || ''),
        seat_number: isSeatObject ? seat.seat_number : seat,
        person_info: {
          is_adult: passenger.is_adult !== undefined ? passenger.is_adult : true,
          first_name: passenger.first_name || '',
          last_name: passenger.last_name || '',
          patronymic: passenger.patronymic || '',
          gender: passenger.gender !== undefined ? passenger.gender : true,
          birthday: passenger.birthday || '',
          document_type: passenger.document_type || 'паспорт',
          document_data: passenger.document_type === 'паспорт'
            ? `${passenger.document_series || ''} ${passenger.document_data || ''}`.trim()
            : passenger.document_data || '',
        },
        is_child: !passenger.is_adult,
        include_children_seat: false,
      }
    })
  }, [passengers])

  const handlePay = useCallback(async (formData) => {
    const validationErrors = validateBuyerForm(formData)
    
    if (Object.keys(validationErrors).length > 0) {
      return validationErrors
    }

    setBuyerData(formData)
    setLoading(true)
    setError(null)

    try {
      const orderData = {
        user: {
          first_name: formData.first_name,
          last_name: formData.last_name,
          patronymic: formData.patronymic,
          phone: formData.phone,
          email: formData.email,
          payment_method: paymentMethod,
        },
        departure: {
          route_direction_id: dep?._id || selectedRoute?._id || '',
          seats: buildSeatsData(seats, dep),
        },
      }

      if (hasReturn && arr && returnSeats.length > 0) {
        orderData.arrival = {
          route_direction_id: arr._id || selectedRoute?._id || '',
          seats: buildSeatsData(returnSeats, arr),
        }
      }

      await createOrder(orderData)
      navigate('/fe-2-diplom/confirmation')
      return null
    } catch (err) {
      setError(err.message)
      return validationErrors
    } finally {
      setLoading(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentMethod, dep, arr, hasReturn, selectedRoute, returnSeats, seats, buildSeatsData])

  return { handlePay, loading, error }
}
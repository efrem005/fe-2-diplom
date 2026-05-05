import { useEffect, useState, useCallback } from 'react'

export function usePassengersValidation(passengers, totalSeatCount) {
  const [isValid, setIsValid] = useState(false)

  const checkAge = useCallback((birthday, isAdult) => {
    if (!birthday) return false
    const birthDate = new Date(birthday)
    const today = new Date()
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    if (isAdult === true) {
      return age >= 18
    } else {
      return age < 18
    }
  }, [])

  useEffect(() => {
    if (!passengers || passengers.length === 0 || passengers.length < totalSeatCount) {
      setIsValid(false)
      return
    }

    const valid = passengers.slice(0, totalSeatCount).every(p => {
      if (!checkAge(p?.birthday, p?.is_adult)) return false

      if (p?.document_type === 'паспорт') {
        return p?.last_name?.trim() && p?.first_name?.trim() && p?.birthday &&
          p?.document_data?.trim() && p?.document_data?.trim().length === 6 &&
          p?.document_series?.trim() && p?.document_series?.trim().length === 4
      }
      if (p?.document_type === 'свидетельство') {
        return p?.last_name?.trim() && p?.first_name?.trim() && p?.birthday &&
          p?.document_data?.trim() && p?.document_data?.trim().length === 12
      }
        return p?.last_name?.trim() && p?.first_name?.trim() && p?.birthday &&
          p?.document_data?.trim() && p?.document_data?.trim().length === 7 &&
          p?.document_series?.trim() && p?.document_series?.trim().length === 2
    })
    setIsValid(valid)
  }, [passengers, totalSeatCount, checkAge])

  return { isValid, checkAge }
}

export function usePassengersInitializer(passengers, totalSeatCount, setPassengers, addPassenger) {
  useEffect(() => {
    if (passengers.length > totalSeatCount && totalSeatCount > 0) {
      setPassengers(passengers.slice(0, totalSeatCount))
    }
    else if (totalSeatCount > 0 && passengers.length < totalSeatCount) {
      const needed = totalSeatCount - passengers.length
      for (let i = 0; i < needed; i++) {
        addPassenger({
          is_adult: true,
          first_name: '',
          last_name: '',
          patronymic: '',
          gender: true,
          birthday: '',
          document_type: 'паспорт',
          document_series: '',
          document_data: '',
          mobility_restricted: false,
        })
      }
    }
    else if (totalSeatCount === 0 && passengers.length > 0) {
      setPassengers([])
    }
  }, [totalSeatCount, passengers.length, setPassengers, addPassenger, passengers])
}
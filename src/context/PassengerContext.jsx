/* eslint-disable react/prop-types, react-refresh/only-export-components */
import { createContext, useContext, useState, useCallback } from 'react'

const PassengerContext = createContext(null)

export function PassengerProvider({ children }) {
  const [passengers, setPassengers] = useState([])

  const addPassenger = useCallback((passenger) => {
    setPassengers(prev => [...prev, passenger])
  }, [])

  const removePassenger = useCallback((index) => {
    setPassengers(prev => prev.filter((_, i) => i !== index))
  }, [])

  const updatePassenger = useCallback((index, data) => {
    setPassengers(prev => prev.map((p, i) => (i === index ? { ...p, ...data } : p)))
  }, [])

  const clearPassengers = useCallback(() => {
    setPassengers([])
  }, [])

  return (
    <PassengerContext.Provider value={{
      passengers, setPassengers,
      addPassenger, removePassenger, updatePassenger,
      clearPassengers,
    }}>
      {children}
    </PassengerContext.Provider>
  )
}

export function usePassengers() {
  const context = useContext(PassengerContext)
  if (!context) throw new Error('usePassengers must be used within PassengerProvider')
  return context
}
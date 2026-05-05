/* eslint-disable react/prop-types, react-refresh/only-export-components */
import { createContext, useContext, useState, useCallback } from 'react'

const RouteContext = createContext(null)

export function RouteProvider({ children }) {
  const [selectedRoute, setSelectedRoute] = useState(null)
  const [selectedSeats, setSelectedSeats] = useState([])
  const [selectedReturnSeats, setSelectedReturnSeats] = useState([])
  const [returnRouteId, setReturnRouteId] = useState(null)
  const [coachServices, setCoachServices] = useState({
    linensPrice: 0,
    wifiPrice: 0,
    isLinensIncluded: false,
    haveWifi: false,
    haveAirConditioning: false,
  })

  const clearSeats = useCallback(() => {
    setSelectedSeats([])
    setSelectedReturnSeats([])
    setReturnRouteId(null)
  }, [])

  return (
    <RouteContext.Provider value={{
      selectedRoute, setSelectedRoute,
      selectedSeats, setSelectedSeats,
      selectedReturnSeats, setSelectedReturnSeats,
      returnRouteId, setReturnRouteId,
      coachServices, setCoachServices,
      clearSeats,
    }}>
      {children}
    </RouteContext.Provider>
  )
}

export function useRoute() {
  const context = useContext(RouteContext)
  if (!context) throw new Error('useRoute must be used within RouteProvider')
  return context
}
/* eslint-disable react/prop-types, react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'

const LoadingContext = createContext(null)

export function LoadingProvider({ children }) {
  const [loading, setLoading] = useState({
    routes: false,
    seats: false,
    passengers: false,
  })

  return (
    <LoadingContext.Provider value={{ loading, setLoading }}>
      {children}
    </LoadingContext.Provider>
  )
}

export function useLoading() {
  const context = useContext(LoadingContext)
  if (!context) throw new Error('useLoading must be used within LoadingProvider')
  return context
}
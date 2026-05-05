/* eslint-disable react/prop-types, react-refresh/only-export-components */
import { createContext, useContext, useState, useCallback } from 'react'

const SearchContext = createContext(null)

export function SearchProvider({ children }) {
  const [searchParams, setSearchParams] = useState({
    fromCity: null,
    toCity: null,
    dateStart: '',
    dateEnd: '',
  })

  const clearSearch = useCallback(() => {
    setSearchParams({
      fromCity: null,
      toCity: null,
      dateStart: '',
      dateEnd: '',
    })
  }, [])

  return (
    <SearchContext.Provider value={{ searchParams, setSearchParams, clearSearch }}>
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  const context = useContext(SearchContext)
  if (!context) throw new Error('useSearch must be used within SearchProvider')
  return context
}
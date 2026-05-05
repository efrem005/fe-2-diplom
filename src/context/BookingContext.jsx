/* eslint-disable react/prop-types, react-refresh/only-export-components */
import { createContext } from 'react'
import { SearchProvider, useSearch } from './SearchContext'
import { RouteProvider, useRoute } from './RouteContext'
import { FilterProvider, useFilters } from './FilterContext'
import { PassengerProvider, usePassengers } from './PassengerContext'
import { PaymentProvider, usePayment } from './PaymentContext'
import { LoadingProvider, useLoading } from './LoadingContext'

export const BookingContext = createContext(null)

export { useSearch, useRoute, useFilters, usePassengers, usePayment, useLoading }

function CombinedProvider({ children }) {
  const search = useSearch()
  const route = useRoute()
  const filters = useFilters()
  const passengers = usePassengers()
  const payment = usePayment()
  const loading = useLoading()

  const clearAll = () => {
    search.clearSearch()
    route.clearSeats()
    passengers.clearPassengers()
    payment.clearPayment()
  }

  const value = {
    ...search,
    ...route,
    ...filters,
    ...passengers,
    ...payment,
    ...loading,
    clearAll,
  }

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  )
}

export function BookingProvider({ children }) {
  return (
    <SearchProvider>
      <RouteProvider>
        <FilterProvider>
          <PassengerProvider>
            <PaymentProvider>
              <LoadingProvider>
                <CombinedProvider>
                  {children}
                </CombinedProvider>
              </LoadingProvider>
            </PaymentProvider>
          </PassengerProvider>
        </FilterProvider>
      </RouteProvider>
    </SearchProvider>
  )
}
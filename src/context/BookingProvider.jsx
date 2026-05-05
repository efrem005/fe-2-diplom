/* eslint-disable react/prop-types */
import { SearchProvider } from './SearchContext'
import { RouteProvider } from './RouteContext'
import { FilterProvider } from './FilterContext'
import { PassengerProvider } from './PassengerContext'
import { PaymentProvider } from './PaymentContext'
import { LoadingProvider } from './LoadingContext'

export function BookingProvider({ children }) {
  return (
    <SearchProvider>
      <RouteProvider>
        <FilterProvider>
          <PassengerProvider>
            <PaymentProvider>
              <LoadingProvider>
                {children}
              </LoadingProvider>
            </PaymentProvider>
          </PassengerProvider>
        </FilterProvider>
      </RouteProvider>
    </SearchProvider>
  )
}
import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Steps from '../../components/Steps/Steps'
import DetailsTrip from '../../components/DetailsTrip/DetailsTrip'
import PassengerFormsList from '../../components/PassengerFormsList/PassengerFormsList'
import CheckoutFooter from '../../components/CheckoutFooter/CheckoutFooter'
import { BookingContext } from '../../context/BookingContext'
import { usePassengersValidation, usePassengersInitializer } from '../../hooks/usePassengersValidation'
import './Checkout.css'

function Checkout() {
  const navigate = useNavigate()
  const [showErrors, setShowErrors] = useState(false)
  const {
    selectedSeats, selectedReturnSeats, returnRouteId, selectedRoute,
    passengers, addPassenger, updatePassenger, setPassengers,
    totalPrice,
  } = useContext(BookingContext)

  const dep = selectedRoute?.departure || {}
  const arr = selectedRoute?.arrival || {}
  const hasReturn = !!returnRouteId
  const seats = selectedSeats || []
  const returnSeats = hasReturn ? selectedReturnSeats : []
  const totalSeatCount = seats.length + returnSeats.length

  usePassengersInitializer(passengers, totalSeatCount, setPassengers, addPassenger)
  const { isValid } = usePassengersValidation(passengers, totalSeatCount)



  const handlePassengerChange = (index, data) => {
    if (data === null) return
    updatePassenger(index - 1, data)
  }

  const handleSubmit = (e) => {
    if (!isValid) {
      e.preventDefault()
      setShowErrors(true)
      return
    }
  }

  const handleBack = () => navigate(-1)
  const handleNext = (e) => {
    e.preventDefault()
    if (!isValid) {
      setShowErrors(true)
      return
    }
    navigate('/fe-2-diplom/payment')
  }

  return (
    <div className="checkout">
      <Steps currentStep={2} />

      <div className="checkout__layout">
        <DetailsTrip 
          dep={dep} 
          arr={arr} 
          seats={seats} 
          returnSeats={returnSeats} 
          totalPrice={totalPrice} 
        />

        <div className="checkout__content">
          <form className="checkout__form" onSubmit={handleSubmit}>
            <PassengerFormsList
              passengers={passengers}
              onAddPassenger={addPassenger}
              onPassengerChange={handlePassengerChange}
              showErrors={showErrors}
            />
            <CheckoutFooter
              onBack={handleBack}
              onNext={handleNext}
            />
          </form>
        </div>
      </div>
    </div>
  )
}

export default Checkout
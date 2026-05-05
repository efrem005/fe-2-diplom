import { useContext, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookingContext } from '../../context/BookingContext'
import Steps from '../../components/Steps/Steps'
import DetailsTrip from '../../components/DetailsTrip/DetailsTrip'
import ConfirmationSuccess from '../../components/ConfirmationSuccess/ConfirmationSuccess'
import TrainCard from '../../components/TrainCard/TrainCard'
import PassengersList from '../../components/PassengersList/PassengersList'
import PaymentInfo from '../../components/PaymentInfo/PaymentInfo'
import './Confirmation.css'

function Confirmation() {
  const navigate = useNavigate()
  const {
    buyerData,
    selectedSeats,
    selectedReturnSeats,
    selectedRoute,
    passengers,
    paymentMethod,
    totalPrice,
    returnRouteId,
    clearAll,
  } = useContext(BookingContext)

  const dep = selectedRoute?.departure || {}
  const arr = selectedRoute?.arrival || {}
  const hasReturn = !!returnRouteId
  const seats = useMemo(() => selectedSeats || [], [selectedSeats])
  const returnSeats = useMemo(() => hasReturn ? selectedReturnSeats : [], [hasReturn, selectedReturnSeats])

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState(null)

  const allSeatTypes = useMemo(() => {
    const types = {}
    
    seats.forEach((seat) => {
      if (!types[seat.coach_type]) {
        types[seat.coach_type] = { count: 0, price: seat.price }
      }
      types[seat.coach_type].count += 1
    })
    
    if (hasReturn) {
      returnSeats.forEach((seat) => {
        if (!types[seat.coach_type]) {
          types[seat.coach_type] = { count: 0, price: seat.price }
        }
        types[seat.coach_type].count += 1
      })
    }
    
    return types
  }, [seats, returnSeats, hasReturn])

  const handleConfirm = async () => {
    setLoading(true)
    setError(null)
    try {
      setSuccess(true)
      clearAll()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="confirmation">
        <Steps currentStep={4} />
        <ConfirmationSuccess 
          email={buyerData?.email}
          onGoHome={() => {
            clearAll()
            navigate('/fe-2-diplom/')
          }}
        />
      </div>
    )
  }

  return (
    <div className="confirmation">
      <Steps currentStep={4} />

      <div className="confirmation__layout">
        <DetailsTrip dep={dep} arr={arr} seats={seats} returnSeats={returnSeats} totalPrice={totalPrice} />

        <div className="confirmation__content">
          <div className="container">
            {dep?._id && (
              <TrainCard
                dep={dep}
                arr={arr}
                hasReturn={hasReturn}
                allSeatTypes={allSeatTypes}
                onChangeSeats={() => navigate('/fe-2-diplom/seats/' + dep._id)}
              />
            )}

            <PassengersList
              passengers={passengers}
              totalPrice={totalPrice}
              onEdit={() => navigate('/fe-2-diplom/checkout')}
            />

            <PaymentInfo
              paymentMethod={paymentMethod}
              onEdit={() => navigate('/fe-2-diplom/payment')}
            />

            {error && <div className="confirmation__error">{error}</div>}
            
            <div className="confirm-section">
              <button
                className="btn-confirm"
                onClick={handleConfirm}
                disabled={loading}
              >
                {loading ? 'Оформление...' : 'ПОДТВЕРДИТЬ'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Confirmation
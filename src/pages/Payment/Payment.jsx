import { useContext, useState, useMemo, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import DetailsTrip from '../../components/DetailsTrip/DetailsTrip'
import Steps from '../../components/Steps/Steps'
import BuyerForm from '../../components/BuyerForm/BuyerForm'
import PaymentMethodSelector from '../../components/PaymentMethodSelector/PaymentMethodSelector'
import { BookingContext } from '../../context/BookingContext'
import { useOrderCreation } from '../../hooks/useOrderCreation'
import { validateBuyerField } from '../../utils/validation'
import './Payment.css'

function Payment() {
  const navigate = useNavigate()
  const { buyerData, selectedRoute, selectedSeats, selectedReturnSeats, returnRouteId, totalPrice, paymentMethod, setPaymentMethod } = useContext(BookingContext)

  const { handlePay, loading, error } = useOrderCreation()

  const dep = useMemo(() => selectedRoute?.departure || {}, [selectedRoute])
  const arr = useMemo(() => selectedRoute?.arrival || {}, [selectedRoute])
  const hasReturn = !!returnRouteId
  const seats = useMemo(() => selectedSeats || [], [selectedSeats])
  const returnSeats = useMemo(() => hasReturn ? selectedReturnSeats : [], [hasReturn, selectedReturnSeats])

  const [formData, setFormData] = useState({
    first_name: buyerData?.first_name || '',
    last_name: buyerData?.last_name || '',
    patronymic: buyerData?.patronymic || '',
    phone: buyerData?.phone || '',
    email: buyerData?.email || '',
  })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const handleChange = useCallback((e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    const error = validateBuyerField(name, value)
    setErrors(prev => ({ ...prev, [name]: error }))
  }, [])

  const handleBlur = useCallback((name) => {
    setTouched(prev => ({ ...prev, [name]: true }))
  }, [])

  const onPay = async () => {
    setTouched({ last_name: true, first_name: true, phone: true, email: true })
    const validationErrors = await handlePay(formData)
    if (validationErrors) {
      setErrors(validationErrors)
    }
  }

  return (
    <div className="payment">
      <Steps currentStep={3} />

      <div className="payment__layout">
        <DetailsTrip dep={dep} arr={arr} seats={seats} returnSeats={returnSeats} totalPrice={totalPrice} />

        <div className="payment__content">
          <BuyerForm
            formData={formData}
            errors={errors}
            touched={touched}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <PaymentMethodSelector
            paymentMethod={paymentMethod}
            onChange={setPaymentMethod}
          />

          {error && <div className="payment__error">{error}</div>}

          <div className="payment__actions">
            <button
              className="payment__submit"
              onClick={onPay}
              disabled={loading}
            >
              {loading ? 'Оплата...' : `ОПЛАТИТЬ ${totalPrice || 0} ₽`}
            </button>
            <button
              className="payment__back"
              onClick={() => navigate(-1)}
            >
              НАЗАД
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Payment
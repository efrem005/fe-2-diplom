/* eslint-disable react/prop-types, react-refresh/only-export-components */
import { createContext, useContext, useState, useCallback } from 'react'

const PaymentContext = createContext(null)

export function PaymentProvider({ children }) {
  const [buyerData, setBuyerData] = useState({
    first_name: '',
    last_name: '',
    patronymic: '',
    phone: '',
    email: '',
  })

  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [totalPrice, setTotalPrice] = useState(0)

  const clearPayment = useCallback(() => {
    setBuyerData({
      first_name: '',
      last_name: '',
      patronymic: '',
      phone: '',
      email: '',
    })
    setTotalPrice(0)
  }, [])

  return (
    <PaymentContext.Provider value={{
      buyerData, setBuyerData,
      paymentMethod, setPaymentMethod,
      totalPrice, setTotalPrice,
      clearPayment,
    }}>
      {children}
    </PaymentContext.Provider>
  )
}

export function usePayment() {
  const context = useContext(PaymentContext)
  if (!context) throw new Error('usePayment must be used within PaymentProvider')
  return context
}
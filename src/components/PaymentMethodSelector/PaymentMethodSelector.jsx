import PropTypes from 'prop-types'

function PaymentMethodSelector({ paymentMethod, onChange }) {
  return (
    <div className="checkout__section">
      <h3 className="checkout__section-title">Способ оплаты</h3>
      <div className="checkout__payment">
        <label className="checkout__radio">
          <input
            type="radio"
            name="payment"
            checked={paymentMethod === 'online'}
            onChange={() => onChange('online')}
          />
          <span>Онлайн</span>
        </label>
        <div className="checkout__payment-methods">
          <span className="checkout__payment-method">Банковской картой</span>
          <span className="checkout__payment-method">PayPal</span>
          <span className="checkout__payment-method">Visa QIWI Wallet</span>
        </div>
        <label className="checkout__radio">
          <input
            type="radio"
            name="payment"
            checked={paymentMethod === 'cash'}
            onChange={() => onChange('cash')}
          />
          <span>Наличными</span>
        </label>
      </div>
    </div>
  )
}

PaymentMethodSelector.propTypes = {
  paymentMethod: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
}

export default PaymentMethodSelector
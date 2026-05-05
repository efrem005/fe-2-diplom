import PropTypes from 'prop-types'

function PaymentInfo({ paymentMethod, onEdit }) {
  return (
    <div className="card">
      <div className="card-header">Способ оплаты</div>
      <div className="payment-section">
        <div className="payment-method">
          {paymentMethod === 'cash' ? 'Наличными' : 'Онлайн'}
        </div>
        <div className="payment-actions">
          <button className="btn-change" onClick={onEdit}>
            Изменить
          </button>
        </div>
      </div>
    </div>
  )
}

PaymentInfo.propTypes = {
  paymentMethod: PropTypes.string.isRequired,
  onEdit: PropTypes.func.isRequired,
}

export default PaymentInfo
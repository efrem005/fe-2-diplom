import { useState } from 'react'
import { subscribe } from '../../services/api'
import Modal from '../Modal/Modal'
import './Subscription.css'

function Subscription() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('idle')
    if (!email) return
    setStatus('loading')
    subscribe(email)
      .then(() => {
        setStatus('success')
        setEmail('')
      })
      .catch(() => {
        setStatus('error')
      })
  }

  const handleCloseModal = () => {
    setStatus('idle')
  }

  return (
    <div className="subscription">
      <h4 className="subscription__title">Подписка</h4>
      <p className="subscription__text">Будьте в курсе событий</p>
      <form className="subscription__form" onSubmit={handleSubmit}>
        <input
          type="email"
          className="subscription__input"
          placeholder="e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button
          type="submit"
          className="subscription__button"
          disabled={status === 'loading'}
        >
          ОТПРАВИТЬ
        </button>
      </form>

      <Modal isOpen={status === 'success' || status === 'error'} onClose={handleCloseModal}>
        {status === 'success' && (
          <div className="subscription__modal">
            <div className="subscription__modal-icon subscription__modal-icon--success">✓</div>
            <h3 className="subscription__modal-title">Вы успешно подписались!</h3>
            <p className="subscription__modal-text">Теперь вы будете получать новости на ваш email.</p>
            <button className="subscription__modal-button" onClick={handleCloseModal}>
              ОК
            </button>
          </div>
        )}
        {status === 'error' && (
          <div className="subscription__modal">
            <div className="subscription__modal-icon subscription__modal-icon--error">✕</div>
            <h3 className="subscription__modal-title">Ошибка подписки</h3>
            <p className="subscription__modal-text">Произошла ошибка. Попробуйте позже.</p>
            <button className="subscription__modal-button" onClick={handleCloseModal}>
              ОК
            </button>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Subscription
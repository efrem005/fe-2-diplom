import { useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import PropTypes from 'prop-types'
import './Modal.css'

function Modal({ isOpen, onClose, children = null }) {
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') {
      onClose()
    }
  }, [onClose])

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, handleKeyDown])

  if (!isOpen) return null

  const modalElement = (
    <div className="modal" onClick={onClose}>
      <div className="modal__overlay">
        <div className="modal__content" onClick={(e) => e.stopPropagation()}>
          <button className="modal__close" onClick={onClose}>
            ✕
          </button>
          {children}
        </div>
      </div>
    </div>
  )

  return createPortal(modalElement, document.body)
}

Modal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  children: PropTypes.node,
}

export default Modal

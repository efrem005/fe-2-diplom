import Subscription from '../Subscription/Subscription'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__contacts">
          <h3 className="footer__title">Свяжитесь с нами</h3>
          <div className="footer__contact-item">
            <img src="/fe-2-diplom/img/phone.svg" alt="" />
            <a href="tel:88000000000">8 (800) 000 00 00</a>
          </div>
          <div className="footer__contact-item">
            <img src="/fe-2-diplom/img/mail.svg" alt="" />
            <a href="mailto:inbox@mail.ru">inbox@mail.ru</a>
          </div>
          <div className="footer__contact-item">
            <img src="/fe-2-diplom/img/skype.svg" alt="" />
            <span>tu.train.tickets</span>
          </div>
          <div className="footer__contact-item">
            <img src="/fe-2-diplom/img/map.svg" alt="" />
            <span>г. Москва, ул. Московская 27-35, 555 555</span>
          </div>
        </div>
        <div className="footer__subscription">
          <Subscription />
          <div className="footer__socials">
            <h4 className="footer__socials-title">Подписывайтесь на нас</h4>
            <div className="footer__socials-list">
              <span className="footer__social-icon">
                <img src="/fe-2-diplom/img/youtube.svg" alt="Youtube" />
              </span>
              <span className="footer__social-icon">
                <img src="/fe-2-diplom/img/LinkedIn.svg" alt="linkedIn" />
              </span>
              <span className="footer__social-icon">
                <img src="/fe-2-diplom/img/google.svg" alt="youtube" />
              </span>
              <span className="footer__social-icon">
                <img src="/fe-2-diplom/img/facebook.svg" alt="youtube" />
              </span>
              <span className="footer__social-icon">
                <img src="/fe-2-diplom/img/twitter.svg" alt="twitter" />
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <span className="footer__bottom-logo">Лого</span>
        <span className="footer__bottom-copy">2018 WEB</span>
      </div>
    </footer>
  )
}

export default Footer

import SearchForm from '../../components/SearchForm/SearchForm'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <section className="home__hero" id="search">
        <div className="home__hero-overlay" />
        <div className="home__hero-content">
          <h1 className="home__hero-title">
            Вся жизнь —<br />
            <strong>путешествие!</strong>
          </h1>
          <SearchForm />
        </div>
      </section>

      <section className="home__about" id="about">
        <div className="home__container">
          <h2 className="home__section-title">О НАС</h2>
          <div className="home__about-content">
            <p className="home__about-text home__about-text--accent">
              Мы рады видеть вас! Мы работаем для Вас с 2003 года. 14 лет мы наблюдаем, как с каждым днем
              все больше людей заказывают жд билеты через интернет.
            </p>
            <p className="home__about-text">
              Сегодня можно заказать железнодорожные билеты онлайн всего в 2 клика, но стоит ли это делать?
              Мы расскажем о преимуществах заказа через интернет.
            </p>
            <p className="home__about-text home__about-text--bold">
              Покупать жд билеты дешево можно за 90 суток до отправления поезда.
              Благодаря динамическому ценообразованию цена на билеты в это время самая низкая.
            </p>
          </div>
        </div>
      </section>

      <section className="home__how" id="how">
        <div className="home__container">
          <div className="home__how-header">
            <h2 className="home__section-title home__section-title--light">КАК ЭТО РАБОТАЕТ</h2>
            <button className="home__how-more">Узнать больше</button>
          </div>
          <div className="home__how-items">
            <div className="home__how-item">
              <div className="home__how-icon">
                <img src="/fe-2-diplom/img/main-work-icon-1.png" alt="main-work-icon-1" />
              </div>
              <p className="home__how-label">Удобный заказ<br />на сайте</p>
            </div>
            <div className="home__how-item">
              <div className="home__how-icon">
                <img src="/fe-2-diplom/img/main-work-icon-2.png" alt="main-work-icon-2" />
              </div>
              <p className="home__how-label">Нет необходимости<br />ехать в офис</p>
            </div>
            <div className="home__how-item">
              <div className="home__how-icon">
                <img src="/fe-2-diplom/img/main-work-icon-3.png" alt="main-work-icon-3" />
              </div>
              <p className="home__how-label">Огромный выбор<br />направлений</p>
            </div>
          </div>
        </div>
      </section>

      <section className="home__reviews" id="reviews">
        <div className="home__container">
          <h2 className="home__section-title">ОТЗЫВЫ</h2>
          <div className="home__reviews-list">
            <div className="home__review">
              <div className="home__review-avatar">
                <img src="/fe-2-diplom/img/feedback-avatar-image-1.png" alt="feedback-avatar-image-1" />
              </div>
              <div className="home__review-content">
                <h4 className="home__review-author">Екатерина Вальнова</h4>
                <p className="home__review-text">
                  «Доброжелательные подсказки на всех этапах помогут правильно заполнить поля и без
                  затруднений купить авиа или ж/д билет, даже если вы заказываете онлайн билет впервые.»
                </p>
              </div>
            </div>
            <div className="home__review">
              <div className="home__review-avatar">
                <img src="/fe-2-diplom/img/feedback-avatar-image-2.png" alt="feedback-avatar-image-2" />
              </div>
              <div className="home__review-content">
                <h4 className="home__review-author">Евгений Стрыкало</h4>
                <p className="home__review-text">
                  «СМС-сопровождение до посадки. Сразу после оплаты ж/д билетов и за 3 часа до
                  отправления мы пришлем вам СМС-напоминание о поездке.»
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

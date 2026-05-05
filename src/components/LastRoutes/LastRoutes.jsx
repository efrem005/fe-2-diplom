import { useEffect, useState } from 'react'
import { getLastRoutes } from '../../services/api'
import './LastRoutes.css'

function LastRoutes() {
  const [routes, setRoutes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getLastRoutes()
      .then(data => {
        setRoutes(data || [])
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) return null
  if (error) return null

  return (
    <section className="last-routes">
      <h2 className="last-routes__title">ПОСЛЕДНИЕ БИЛЕТЫ</h2>
      <div className="last-routes__list">
        {routes.slice(0, 5).map(route => {
          const dep = route.departure || {}
          const fromData = dep.from || {}
          const toData = dep.to || {}
          const priceInfo = dep.price_info || {}
          const fromCity = fromData.city?.name || 'Город'
          const toCity = toData.city?.name || 'Город'
          const fromStation = fromData.railway_station_name || ''
          const toStation = toData.railway_station_name || ''

          // Берём первую доступную цену из price_info
          let price = route.min_price || 0
          if (!price && priceInfo.fourth) price = priceInfo.fourth.top_price || priceInfo.fourth.bottom_price
          if (!price && priceInfo.third) price = priceInfo.third.top_price || priceInfo.third.bottom_price
          if (!price && priceInfo.second) price = priceInfo.second.top_price || priceInfo.second.bottom_price
          if (!price && priceInfo.first) price = priceInfo.first.top_price || priceInfo.first.bottom_price

          const hasWifi = dep.have_wifi
          const hasAC = dep.have_air_conditioning

          return (
            <div key={dep._id} className="last-routes__card">
              <div className="last-routes__card-route">
                <div className="last-routes__card-from">
                  <span className="last-routes__card-city">{fromCity}</span>
                  {fromStation && <span className="last-routes__card-station">{fromStation}</span>}
                </div>
                <div className="last-routes__card-to">
                  <span className="last-routes__card-city">{toCity}</span>
                  {toStation && <span className="last-routes__card-station">{toStation}</span>}
                </div>
              </div>
              <div className="last-routes__card-footer">
                <div className="last-routes__card-features">
                  {hasWifi && <span className="last-routes__card-feature">
                    <img src="/fe-2-diplom/img/wifi.svg" alt="wifi" />
                  </span>}
                  {hasAC && <span className="last-routes__card-feature">
                    <img src="/fe-2-diplom/img/conditioner.svg" alt="conditioner" />
                  </span>}
                </div>
                <span className="last-routes__card-price">от {price} ₽</span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default LastRoutes

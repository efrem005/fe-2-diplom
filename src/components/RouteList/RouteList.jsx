import PropTypes from 'prop-types'
import RouteCard from '../RouteCard/RouteCard'
import './RouteList.css'

function RouteList({ routes = [] }) {

  if (!routes || routes.length === 0) {
    return <div className="route-list__empty">Направления не найдены</div>
  }

  return (
    <div className="route-list">
      {routes.map((route, index) => (
        <RouteCard key={route._id || route.departure?._id || index} route={route} />
      ))}
    </div>
  )
}

RouteList.propTypes = {
  routes: PropTypes.arrayOf(PropTypes.object),
}

export default RouteList

import PropTypes from 'prop-types'
import { useContext } from 'react'
import { BookingContext } from '../../context/BookingContext'
import './Filters.css'

function Filters({ readOnly = false }) {
  const { filters, updateFilters, resetFilters } = useContext(BookingContext)

  const toggleFilter = (name) => {
    if (readOnly) return
    updateFilters({ [name]: !filters[name] })
  }

  return (
    <aside className={`filters ${readOnly ? 'filters--readonly' : ''}`}>
      <div className="filters__section">
        <label className={`filters__toggle ${readOnly ? 'filters__toggle--disabled' : ''}`} onClick={() => toggleFilter('have_second_class')}>
          <div className="filters__toggle-label">
            <img src="/fe-2-diplom/img/kype.png" alt="kype" />
            <span>Купе</span>
          </div>
          <span className={`filters__switch ${filters.have_second_class ? 'filters__switch--on' : ''}`}>
            <span className="filters__switch-knob" />
          </span>
        </label>
        <label className={`filters__toggle ${readOnly ? 'filters__toggle--disabled' : ''}`} onClick={() => toggleFilter('have_third_class')}>
          <div className="filters__toggle-label">
            <img src="/fe-2-diplom/img/plackart.png" alt="plackart" />
            <span>Плацкарт</span>
          </div>
          <span className={`filters__switch ${filters.have_third_class ? 'filters__switch--on' : ''}`}>
            <span className="filters__switch-knob" />
          </span>
        </label>
        <label className={`filters__toggle ${readOnly ? 'filters__toggle--disabled' : ''}`} onClick={() => toggleFilter('have_fourth_class')}>
          <div className="filters__toggle-label">
            <img src="/fe-2-diplom/img/sedentary.png" alt="sedentary" />
            <span>Сидячий</span>
          </div>
          <span className={`filters__switch ${filters.have_fourth_class ? 'filters__switch--on' : ''}`}>
            <span className="filters__switch-knob" />
          </span>
        </label>
        <label className={`filters__toggle ${readOnly ? 'filters__toggle--disabled' : ''}`} onClick={() => toggleFilter('have_first_class')}>
          <div className="filters__toggle-label">
            <img src="/fe-2-diplom/img/lux.png" alt="lux" />
            <span>Люкс</span>
          </div>
          <span className={`filters__switch ${filters.have_first_class ? 'filters__switch--on' : ''}`}>
            <span className="filters__switch-knob" />
          </span>
        </label>
        <label className={`filters__toggle ${readOnly ? 'filters__toggle--disabled' : ''}`} onClick={() => toggleFilter('have_wifi')}>
          <div className="filters__toggle-label">
            <img src="/fe-2-diplom/img/wifi.png" alt="wifi" />
            <span>Wi-Fi</span>
          </div>
          <span className={`filters__switch ${filters.have_wifi ? 'filters__switch--on' : ''}`}>
            <span className="filters__switch-knob" />
          </span>
        </label>
        <label className={`filters__toggle ${readOnly ? 'filters__toggle--disabled' : ''}`} onClick={() => toggleFilter('is_express')}>
          <span className="filters__toggle-label">
            <img src="/fe-2-diplom/img/express.png" alt="express" />
            <span>Экспресс</span>
          </span>
          <span className={`filters__switch ${filters.is_express ? 'filters__switch--on' : ''}`}>
            <span className="filters__switch-knob" />
          </span>
        </label>
      </div>

      <div className="filters__section filters__section--border">
        <div className="filters__price-header">
          <span className="filters__price-label">Стоимость</span>
          <span className="filters__price-range-text">
            от {filters.price_from || 0} до {filters.price_to || 7000}
          </span>
        </div>
        <div className="filters__price-slider">
          <div className="filters__price-slider-track" />
          <div
            className="filters__price-slider-fill"
            style={{
              left: `${(Number(filters.price_from) / 7000) * 100}%`,
              right: `${100 - (Number(filters.price_to) / 7000) * 100}%`,
            }}
          />
          <input
            type="range"
            className="filters__price-slider-input filters__price-slider-input--min"
            min="0"
            max="7000"
            step="100"
            value={filters.price_from}
            disabled={readOnly}
            onChange={(e) => {
              const val = Math.min(Number(e.target.value), Number(filters.price_to))
              updateFilters({ price_from: val })
            }}
          />
          <input
            type="range"
            className="filters__price-slider-input filters__price-slider-input--max"
            min="0"
            max="7000"
            step="100"
            value={filters.price_to}
            disabled={readOnly}
            onChange={(e) => {
              const val = Math.max(Number(e.target.value), Number(filters.price_from))
              updateFilters({ price_to: val })
            }}
          />
        </div>
        <div className="filters__price-labels">
          <span>0</span>
          <span>{filters.price_from || 0}</span>
          <span>{filters.price_to || 7000}</span>
          <span>7000</span>
        </div>
      </div>

      {!readOnly && (
        <button className="filters__reset" onClick={resetFilters}>
          Сбросить фильтры
        </button>
      )}
    </aside>
  )
}

Filters.propTypes = {
  readOnly: PropTypes.bool,
}

export default Filters

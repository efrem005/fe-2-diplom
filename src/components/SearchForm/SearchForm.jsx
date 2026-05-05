import { useState, useContext } from 'react'
/* eslint-disable react/prop-types */
import { useNavigate } from 'react-router-dom'
import { BookingContext } from '../../context/BookingContext'
import CityAutocomplete from '../CityAutocomplete/CityAutocomplete'
import './SearchForm.css'

function SearchForm({ variant = 'home' }) {
  const navigate = useNavigate()
  const { searchParams, setSearchParams } = useContext(BookingContext)
  const [localForm, setLocalForm] = useState({
    fromCity: searchParams.fromCity,
    toCity: searchParams.toCity,
    dateStart: searchParams.dateStart,
    dateEnd: searchParams.dateEnd,
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setLocalForm(prev => ({ ...prev, [name]: value }))
  }

  const handleFromCitySelect = (city) => {
    setLocalForm(prev => ({ ...prev, fromCity: city }))
    setErrors(prev => ({ ...prev, from: '' }))
  }

  const handleToCitySelect = (city) => {
    setLocalForm(prev => ({ ...prev, toCity: city }))
    setErrors(prev => ({ ...prev, to: '' }))
  }

  const handleSwap = () => {
    setLocalForm(prev => ({
      fromCity: prev.toCity,
      toCity: prev.fromCity,
      dateStart: prev.dateStart,
      dateEnd: prev.dateEnd,
    }))
  }

  const validate = () => {
    const newErrors = {}
    if (!localForm.fromCity) newErrors.from = 'Выберите город отправления'
    if (!localForm.toCity) newErrors.to = 'Выберите город прибытия'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    setSearchParams({
      fromCity: localForm.fromCity,
      toCity: localForm.toCity,
      dateStart: localForm.dateStart,
      dateEnd: localForm.dateEnd,
    })

    const params = new URLSearchParams({
      fromCityId: localForm.fromCity._id,
      toCityId: localForm.toCity._id,
    })
    if (localForm.dateStart) params.set('dateStart', localForm.dateStart)
    if (localForm.dateEnd) params.set('dateEnd', localForm.dateEnd)

    navigate(`/fe-2-diplom/search?${params.toString()}`)
  }

  if (variant === 'search') {
    return (
      <div className="search-form search-form--search">
        <form onSubmit={handleSubmit} className="search-form__inner">
          <div className="search-form__section">
            <span className="search-form__label">Направление</span>
            <div className="search-form__row">
              <CityAutocomplete
                placeholder="Откуда"
                value={localForm.fromCity?.name || ''}
                onChange={handleFromCitySelect}
                errors={errors.from}
              />
              <button type="button" className="search-form__swap" onClick={handleSwap} aria-label="Поменять города">⇄</button>
              <CityAutocomplete
                placeholder="Куда"
                value={localForm.toCity?.name || ''}
                onChange={handleToCitySelect}
                errors={errors.to}
              />
            </div>
          </div>
          <div className="search-form__section">
            <span className="search-form__label">Дата</span>
            <div className="search-form__row">
              <input
                type="date"
                name="dateStart"
                className="search-form__input"
                value={localForm.dateStart}
                onChange={handleChange}
              />
              <input
                type="date"
                name="dateEnd"
                className="search-form__input"
                value={localForm.dateEnd}
                onChange={handleChange}
              />
            </div>
          </div>
          <button type="submit" className="search-form__button">
            НАЙТИ БИЛЕТЫ
          </button>
        </form>
      </div>
    )
  }

  return (
    <form className="search-form search-form--home" onSubmit={handleSubmit}>
      <span className="search-form__label">Направление</span>
      <div className="search-form__direction">
        <CityAutocomplete
          placeholder="Откуда"
          value={localForm.fromCity?.name || ''}
          onChange={handleFromCitySelect}
          errors={errors.from}
        />
        <button type="button" className="search-form__swap" onClick={handleSwap} aria-label="Поменять города">⇄</button>
        <CityAutocomplete
          placeholder="Куда"
          value={localForm.toCity?.name || ''}
          onChange={handleToCitySelect}
          errors={errors.to}
        />
      </div>
      <span className="search-form__label">Дата</span>
      <div className="search-form__dates">
        <input
          type="date"
          name="dateStart"
          className="search-form__input"
          value={localForm.dateStart}
          onChange={handleChange}
        />
        <input
          type="date"
          name="dateEnd"
          className="search-form__input"
          value={localForm.dateEnd}
          onChange={handleChange}
        />
      </div>
      <button type="submit" className="search-form__button">
        НАЙТИ БИЛЕТЫ
      </button>
    </form>
  )
}

export default SearchForm

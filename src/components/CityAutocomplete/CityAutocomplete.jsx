import { useState, useRef, useEffect } from 'react'
import PropTypes from 'prop-types'
import { getCities } from '../../services/api'
import './CityAutocomplete.css'

function CityAutocomplete({ value = '', onChange, placeholder = 'Город', errors = '' }) {
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [inputValue, setInputValue] = useState(value || '')
  const wrapperRef = useRef(null)
  const debounceRef = useRef(null)

  useEffect(() => {
    if (!showSuggestions) return

    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [showSuggestions])

  useEffect(() => {
    setInputValue(value || '')
  }, [value])

  const fetchSuggestions = async (query) => {
    if (query.length < 2) {
      setSuggestions([])
      return
    }
    try {
      const data = await getCities(query)
      setSuggestions(data || [])
    } catch {
      setSuggestions([])
    }
  }

  const handleInputChange = (e) => {
    const val = e.target.value
    setInputValue(val)
    setShowSuggestions(true)

    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => fetchSuggestions(val), 300)
  }

  const handleSelect = (city) => {
    setInputValue(city.name)
    setShowSuggestions(false)
    onChange(city)
  }

  return (
    <div className="city-autocomplete" ref={wrapperRef}>
      <input
        type="text"
        className="search-form__input"
        placeholder={placeholder}
        value={inputValue}
        onChange={handleInputChange}
        onFocus={() => inputValue.length >= 2 && setShowSuggestions(true)}
      />
      {errors && <span className="search-form__error">{errors}</span>}
      {showSuggestions && suggestions.length > 0 && (
        <ul className="city-autocomplete__list">
          {suggestions.map(city => (
            <li
              key={city._id}
              className="city-autocomplete__item"
              onClick={() => handleSelect(city)}
            >
              {city.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

CityAutocomplete.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  errors: PropTypes.string
}

export default CityAutocomplete

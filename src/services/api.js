const API_BASE_URL = import.meta.env.VITE_API_URL

async function fetchApi(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`
  const response = await fetch(url, options)

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`)
  }

  return response.json()
}

/**
 * Поиск городов
 * @param {string} name - название города
 * @returns {Promise<Array>}
 */
export function getCities(name) {
  return fetchApi(`/routes/cities?name=${encodeURIComponent(name)}`)
}

/**
 * Поиск направлений
 * @param {Object} params - параметры поиска
 * @returns {Promise<Object>}
 */
export function getRoutes(params = {}) {
  const query = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.append(key, value)
    }
  })
  return fetchApi(`/routes?${query.toString()}`)
}

/**
 * Последние направления
 * @returns {Promise<Array>}
 */
export function getLastRoutes() {
  return fetchApi('/routes/last')
}

/**
 * Карта мест в вагонах
 * @param {string} routeId - id направления
 * @param {Object} params - фильтры
 * @returns {Promise<Array>}
 */
export function getSeats(routeId, params = {}) {
  const query = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.append(key, value)
    }
  })
  return fetchApi(`/routes/${routeId}/seats?${query.toString()}`)
}

/**
 * Заказ билетов
 * @param {Object} data - данные заказа
 * @returns {Promise<Object>}
 */
export function createOrder(data) {
  return fetchApi('/order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}

/**
 * Подписка на новости
 * @param {string} email
 * @returns {Promise<Object>}
 */
export function subscribe(email) {
  return fetchApi(`/subscribe?email=${encodeURIComponent(email)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  })
}
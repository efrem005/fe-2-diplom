export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validatePhone(phone) {
  return phone.replace(/\D/g, '').length >= 10
}

export function validateBuyerField(name, value) {
  switch (name) {
    case 'email':
      if (value && !validateEmail(value)) return 'Некорректный email'
      break
    case 'phone':
      if (value && !validatePhone(value)) return 'Минимум 10 цифр'
      break
    case 'first_name':
    case 'last_name':
      if (value && value.trim().length < 2) return 'Минимум 2 символа'
      break
    default:
      break
  }
  return ''
}

export function validateBuyerForm(formData) {
  const errors = {}
  if (!formData.last_name?.trim()) errors.last_name = 'Введите фамилию'
  if (!formData.first_name?.trim()) errors.first_name = 'Введите имя'
  if (!formData.phone?.trim()) errors.phone = 'Введите телефон'
  if (!formData.email?.trim()) errors.email = 'Введите email'
  return errors
}

export function formatTime(timestamp) {
  if (!timestamp) return '—'
  const date = new Date(timestamp * 1000)
  return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
}

export function formatDuration(seconds) {
  if (!seconds) return '—'
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  return `${hours}:${minutes.toString().padStart(2, '0')}`
}

export const COACH_TYPE_NAMES = {
  first: 'Люкс',
  second: 'Купе',
  third: 'Плацкарт',
  fourth: 'Сидячий',
}

export const DOCUMENT_TYPES = [
  { value: 'паспорт', label: 'Паспорт РФ' },
  { value: 'свидетельство', label: 'Свидетельство о рождении' },
  { value: 'загранпаспорт', label: 'Загранпаспорт РФ' }
]

export function getDocumentNumberPlaceholder(documentType) {
  switch (documentType) {
    case 'паспорт':
      return '123456'
    case 'свидетельство':
      return 'VII-ЫП-123456'
    case 'загранпаспорт':
      return '123456789'
    default:
      return ''
  }
}

export const DEFAULT_PASSENGER_DATA = {
  is_adult: true,
  first_name: '',
  last_name: '',
  patronymic: '',
  gender: true,
  birthday: '',
  document_type: 'паспорт',
  document_series: '',
  document_data: '',
  mobility_restricted: false,
}
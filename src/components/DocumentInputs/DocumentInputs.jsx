import PropTypes from 'prop-types'
import { DOCUMENT_TYPES, getDocumentNumberPlaceholder } from '../../utils/validation'

function DocumentInputs({ data, showErrors = false, onChange, onBlur }) {
  const hasError = (field) => {
    if (!showErrors) return false
    if (!data[field]?.trim()) return true
    
    if (field === 'document_series' && data.document_type === 'паспорт') {
      return data.document_series.length !== 4
    }
    if (field === 'document_series' && data.document_type === 'загранпаспорт') {
      return data.document_series.length !== 2
    }
    if (field === 'document_data') {
      if (data.document_type === 'паспорт' && data.document_data.length !== 6) return true
      if (data.document_type === 'свидетельство' && data.document_data.length !== 12) return true
      if (data.document_type === 'загранпаспорт' && data.document_data.length !== 7) return true
    }
    return false
  }

  const getErrorText = (field) => {
    if (!showErrors) return null

    if (!data[field]?.trim()) return 'Обязательное поле'
    
    if (field === 'document_series' && data.document_type === 'паспорт') {
      if (data.document_series.length !== 4) return '4 цифры'
    }
    if (field === 'document_series' && data.document_type === 'загранпаспорт') {
      if (data.document_series.length !== 2) return '2 цифры'
    }
    if (field === 'document_data') {
      if (data.document_type === 'паспорт' && data.document_data.length !== 6) return '6 цифр'
      if (data.document_type === 'свидетельство' && data.document_data.length !== 12) return '12 символов'
      if (data.document_type === 'загранпаспорт' && data.document_data.length !== 7) return '7 символов'
    }
    return null
  }

  return (
    <div className="passenger-form__row">
      <div className="passenger-form__group">
        <label className="passenger-form__label">Тип документа</label>
        <select
          name="document_type"
          className="passenger-form__input"
          value={data.document_type || 'паспорт'}
          onChange={onChange}
        >
          {DOCUMENT_TYPES.map(doc => (
            <option key={doc.value} value={doc.value}>{doc.label}</option>
          ))}
        </select>
      </div>
      {(data.document_type === 'паспорт' || data.document_type === 'загранпаспорт') && (
        <div className="passenger-form__group">
          <label className="passenger-form__label">Серия</label>
          <input
            type="text"
            name="document_series"
            className={`passenger-form__input ${hasError('document_series') ? 'passenger-form__input--error' : ''}`}
            maxLength={data.document_type === 'паспорт' ? 4 : 2}
            placeholder="____"
            value={data.document_series || ''}
            onChange={onChange}
            onBlur={() => onBlur('document_series')}
          />
          {getErrorText('document_series') && (
            <span className="passenger-form__error">{getErrorText('document_series')}</span>
          )}
        </div>
      )}
      <div className="passenger-form__group">
        <label className="passenger-form__label">Номер</label>
        <input
          type="text"
          name="document_data"
          className={`passenger-form__input ${hasError('document_data') ? 'passenger-form__input--error' : ''}`}
          value={data.document_data || ''}
          maxLength={data.document_type === 'паспорт' ? 6 : data.document_type === 'свидетельство' ? 12 : 7}
          onChange={onChange}
          onBlur={() => onBlur('document_data')}
          placeholder={getDocumentNumberPlaceholder(data.document_type)}
        />
        {getErrorText('document_data') && (
          <span className="passenger-form__error">{getErrorText('document_data')}</span>
        )}
      </div>
    </div>
  )
}

DocumentInputs.propTypes = {
  data: PropTypes.shape({
    document_type: PropTypes.string,
    document_series: PropTypes.string,
    document_data: PropTypes.string,
  }).isRequired,
  showErrors: PropTypes.bool,
  onChange: PropTypes.func.isRequired,
  onBlur: PropTypes.func.isRequired,
}

export default DocumentInputs
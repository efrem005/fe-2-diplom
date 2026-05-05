import PropTypes from 'prop-types'

function SearchResultsControls({ sort, onSortChange, limit, onLimitChange, totalCount }) {
  return (
    <div className="search-results__header">
      <span className="search-results__count">найдено {totalCount}</span>
      <div className="search-results__controls">
        <div className="search-results__sort">
          <span className="search-results__sort-label">сортировать по:</span>
          <select
            className="search-results__sort-select"
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="date">времени</option>
            <option value="price">стоимости</option>
            <option value="duration">длительности</option>
          </select>
        </div>
        <div className="search-results__per-page">
          <span className="search-results__per-page-label">показывать по:</span>
          <div className="search-results__per-page-buttons">
            <button
              className={`search-results__per-page-btn ${limit === 5 ? 'search-results__per-page-btn--active' : ''}`}
              onClick={() => onLimitChange(5)}
            >
              5
            </button>
            <button
              className={`search-results__per-page-btn ${limit === 10 ? 'search-results__per-page-btn--active' : ''}`}
              onClick={() => onLimitChange(10)}
            >
              10
            </button>
            <button
              className={`search-results__per-page-btn ${limit === 20 ? 'search-results__per-page-btn--active' : ''}`}
              onClick={() => onLimitChange(20)}
            >
              20
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

SearchResultsControls.propTypes = {
  sort: PropTypes.string.isRequired,
  onSortChange: PropTypes.func.isRequired,
  limit: PropTypes.number.isRequired,
  onLimitChange: PropTypes.func.isRequired,
  totalCount: PropTypes.number.isRequired,
}

export default SearchResultsControls
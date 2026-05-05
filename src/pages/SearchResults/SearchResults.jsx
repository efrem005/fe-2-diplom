import { useContext, useState } from 'react'
import Filters from '../../components/Filters/Filters'
import LastRoutes from '../../components/LastRoutes/LastRoutes'
import Pagination from '../../components/Pagination/Pagination'
import RouteList from '../../components/RouteList/RouteList'
import SearchForm from '../../components/SearchForm/SearchForm'
import Steps from '../../components/Steps/Steps'
import SearchResultsControls from '../../components/SearchResultsControls/SearchResultsControls'
import TrainLoaderImages from '../../components/TrainLoaderImages/TrainLoaderImages'
import { BookingContext } from '../../context/BookingContext'
import { useRoutesData } from '../../hooks/useRoutesData'
import './SearchResults.css'

function SearchResults() {
  const { sort, setSort } = useContext(BookingContext)
  const [currentPage, setCurrentPage] = useState(1)
  const [limit, setLimit] = useState(5)

  const { routes, loading, error, totalCount } = useRoutesData(limit, currentPage)

  const totalPages = Math.ceil(totalCount / limit)

  const handleSortChange = (newSort) => {
    setSort(newSort)
  }

  const handleLimitChange = (newLimit) => {
    setLimit(Number(newLimit))
    setCurrentPage(1)
  }

  return (
    <div className="search-results">
      <SearchForm variant="search" />
      <Steps currentStep={1} />

      <div className="search-results__layout">
        <aside className="search-results__sidebar">
          <Filters />
          <LastRoutes />
        </aside>

        <div className="search-results__content">
          <SearchResultsControls
            sort={sort}
            onSortChange={handleSortChange}
            limit={limit}
            onLimitChange={handleLimitChange}
            totalCount={totalCount}
          />

          {error && <div className="search-results__error">{error}</div>}
          {loading && !error ? <TrainLoaderImages /> :
          (
            <>
              <RouteList routes={routes} />
              {(totalPages > 1) && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default SearchResults
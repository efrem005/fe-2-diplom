import { useState, useEffect, useCallback, useContext } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getRoutes } from '../services/api'
import { BookingContext } from '../context/BookingContext'

export function useRoutesData(limit, currentPage) {
  const [searchParams] = useSearchParams()
  const { filters, sort, searchParams: searchParamsContext, setLoading } = useContext(BookingContext)
  
  const [routes, setRoutes] = useState([])
  const [loading, setLoadingLocal] = useState(false)
  const [error, setError] = useState(null)
  const [totalCount, setTotalCount] = useState(0)

  const fetchRoutes = useCallback(async () => {
    setLoadingLocal(true)
    setError(null)

    try {
      let fromCityId = searchParams.get('fromCityId')
      let toCityId = searchParams.get('toCityId')
      
      if ((!fromCityId || !toCityId) && searchParamsContext?.fromCity && searchParamsContext?.toCity) {
        fromCityId = searchParamsContext.fromCity._id
        toCityId = searchParamsContext.toCity._id
      }

      if (!fromCityId || !toCityId) {
        setError('Выберите города в поиске')
        setLoadingLocal(false)
        return
      }

      const params = {
        from_city_id: fromCityId,
        to_city_id: toCityId,
        date_start: searchParams.get('dateStart'),
        date_end: searchParams.get('dateEnd'),
        limit,
        offset: (currentPage - 1) * limit,
        sort,
      }

      if (filters.have_first_class) params.have_first_class = true
      if (filters.have_second_class) params.have_second_class = true
      if (filters.have_third_class) params.have_third_class = true
      if (filters.have_fourth_class) params.have_fourth_class = true
      if (filters.have_wifi) params.have_wifi = true
      if (filters.have_air_conditioning) params.have_air_conditioning = true
      if (filters.is_express) params.is_express = true
      if (filters.price_from) params.price_from = filters.price_from
      if (filters.price_to) params.price_to = filters.price_to

      setLoading(true)
      const data = await getRoutes(params)
      setRoutes(data.items || [])
      setTotalCount(data.total_count || 0)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
      setLoadingLocal(false)
    }
  }, [searchParams, currentPage, filters, sort, limit, searchParamsContext, setLoading])

  useEffect(() => {
    fetchRoutes()
  }, [fetchRoutes])

  return { routes, loading, error, totalCount, refetch: fetchRoutes }
}
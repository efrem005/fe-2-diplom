import { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Steps from '../../components/Steps/Steps'
import Filters from '../../components/Filters/Filters'
import SeatMapDirection from '../../components/SeatMapDirection/SeatMapDirection'
import SeatMapFooter from '../../components/SeatMapFooter/SeatMapFooter'
import TrainLoaderImages from '../../components/TrainLoaderImages/TrainLoaderImages'
import { BookingContext } from '../../context/BookingContext'
import { useSeatsData } from '../../hooks/useSeatsData'
import { useTotalPrice, getActiveCoach } from '../../hooks/useTotalPrice'
import './SeatMap.css'

function SeatMap() {
  const { id } = useParams()
  const navigate = useNavigate()
  const {
    selectedSeats, setSelectedSeats,
    selectedReturnSeats, setSelectedReturnSeats,
    returnRouteId, selectedRoute,
    setCoachServices,
    setTotalPrice, loading,
  } = useContext(BookingContext)

  const hasReturn = !!returnRouteId
  const dep = selectedRoute?.departure || {}
  const arr = selectedRoute?.arrival || {}

  const [depServices, setDepServices] = useState({ linens: false, wifi: false, airConditioning: false })
  const [retServices, setRetServices] = useState({ linens: false, wifi: false, airConditioning: false })

  const depData = useSeatsData(id)
  const retData = useSeatsData(hasReturn ? returnRouteId : null)

  useEffect(() => { 
    if (!depData.activeCoachType) return
    depData.setActiveCoachIndex(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [depData.activeCoachType])

  useEffect(() => { 
    if (!retData.activeCoachType || !hasReturn) return
    retData.setActiveCoachIndex(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasReturn, retData.activeCoachType])

  useEffect(() => {
    const depCoach = depData.coaches.find(item => item.coach?.class_type === depData.activeCoachType)
    if (depCoach?.coach) {
      setCoachServices({
        linensPrice: depCoach.coach.linens_price || 0,
        wifiPrice: depCoach.coach.wifi_price || 0,
        isLinensIncluded: depCoach.coach.is_linens_included || false,
        haveWifi: depCoach.coach.have_wifi || false,
        haveAirConditioning: depCoach.coach.have_air_conditioning || false,
      })
    }
  }, [depData.coaches, depData.activeCoachType, setCoachServices])

  useTotalPrice(
    selectedSeats,
    selectedReturnSeats,
    depData.coaches,
    depServices,
    retData.coaches,
    retServices,
    hasReturn,
    setTotalPrice
  )

  const setDepActiveCoachIndex = (val) => depData.setActiveCoachIndex(val)
  const setRetActiveCoachIndex = (val) => retData.setActiveCoachIndex(val)

  const depCoach = getActiveCoach(depData.coaches, depData.activeCoachType, depData.activeCoachIndex)
  const retCoach = getActiveCoach(retData.coaches, retData.activeCoachType, retData.activeCoachIndex)

  const handleNext = () => navigate('/fe-2-diplom/checkout')

  return (
    <div className="seat-map">
      <Steps currentStep={1} />
      <div className="seat-map__layout">
        <Filters readOnly />
        <div className="seat-map__content">
          <h2 className="seat-map__title">ВЫБОР МЕСТ</h2>
          {!loading ? <TrainLoaderImages /> 
          : (
          <>
            <SeatMapDirection
              route={dep}
              direction="departure"
              coaches={depData.coaches}
              activeType={depData.activeCoachType}
              setActiveType={depData.setActiveCoachType}
              activeIndex={depData.activeCoachIndex}
              setActiveIndex={setDepActiveCoachIndex}
              selectedSeats={selectedSeats}
              setSelectedSeats={setSelectedSeats}
              services={depServices}
              setServices={setDepServices}
              coach={depCoach}
              onBack={() => navigate('/fe-2-diplom/search')}
            />

            {hasReturn && (
              <SeatMapDirection
                route={arr}
                direction="return"
                coaches={retData.coaches}
                activeType={retData.activeCoachType}
                setActiveType={retData.setActiveCoachType}
                activeIndex={retData.activeCoachIndex}
                setActiveIndex={setRetActiveCoachIndex}
                selectedSeats={selectedReturnSeats}
                setSelectedSeats={setSelectedReturnSeats}
                services={retServices}
                setServices={setRetServices}
                coach={retCoach}
                onBack={() => navigate('/fe-2-diplom/search')}
              />
            )}

            <SeatMapFooter
              selectedCount={selectedSeats.length}
              returnSelectedCount={selectedReturnSeats.length}
              hasReturn={hasReturn}
              onNext={handleNext}
            />
          </>
          )}
        </div>
      </div>
    </div>
  )
}

export default SeatMap
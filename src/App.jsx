import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import { BookingProvider } from './context/BookingContext'
import Checkout from './pages/Checkout/Checkout'
import Confirmation from './pages/Confirmation/Confirmation'
import Home from './pages/Home/Home'
import Payment from './pages/Payment/Payment'
import SearchResults from './pages/SearchResults/SearchResults'
import SeatMap from './pages/SeatMap/SeatMap'

function App() {
  return (
    <BrowserRouter>
      <BookingProvider>
        <div className="app">
          <Header />
          <main className="app__main">
            <Routes>
              <Route path="/fe-2-diplom/" element={<Home />} />
              <Route path="/fe-2-diplom/search" element={<SearchResults />} />
              <Route path="/fe-2-diplom/seats/:id" element={<SeatMap />} />
              <Route path="/fe-2-diplom/checkout" element={<Checkout />} />
              <Route path="/fe-2-diplom/payment" element={<Payment />} />
              <Route path="/fe-2-diplom/confirmation" element={<Confirmation />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BookingProvider>
    </BrowserRouter>
  )
}

export default App

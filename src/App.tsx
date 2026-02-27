import { Navigate, Route, Routes } from 'react-router-dom'
import SearchPage from './features/user/pages/SearchPage'
import HotelDetailsPage from './features/user/pages/HotelDetailsPage'
import ReservationPage from './features/user/pages/ReservationPage'
import AdminDashboard from './features/admin/pages/AdminDashboard'
import HotelPage from './features/admin/pages/HotelPage'
import RoomPage from './features/admin/pages/RoomPage'
import BookingPage from './features/admin/pages/BookingPage'
import HomePage from './features/user/pages/HomePage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/hotels-details" element={<HotelDetailsPage />} />
      <Route path='/hotels/:id' element={<HotelDetailsPage />}/>
      <Route path='/search' element={<SearchPage key={window.location.search} />}/>

      <Route path="/reservation/:hotelId/:roomId" element={<ReservationPage/>}/>
      
      <Route path="/admin" element={<AdminDashboard/>} />
      <Route path='/admin/hotels' element={<HotelPage />} />
      <Route path='/admin/rooms' element={<RoomPage />} />
      <Route path='/admin/bookings' element={<BookingPage />} />

      <Route path='*' element={<Navigate to="/" replace />} />

    </Routes>
  )
}

export default App

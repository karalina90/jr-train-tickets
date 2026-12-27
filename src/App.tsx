
import { Route, Routes, useLocation, Navigate } from 'react-router'
import './App.css'
import HomePage from './pages/HomePage/HomePage'
import SearchResultsPage from './pages/SearchResultsPage/SearchResultsPage'
import ReviewPage from './pages/ReviewPage/ReviewPage'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'
import PaymentPage from './pages/PaymentPage/PaymentPage'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import BookedTicketPage from './pages/BookedTicketPage/BookedTicketPage'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'

function App() {

  const location = useLocation();


  return (
    <div className="app">
      <ScrollToTop />

      {location.pathname === '/' ? <Header page="homePage" /> : <Header />}
      

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search-results" element={<SearchResultsPage />} />
        <Route path="/review-booking/:train_code/:class_code" element={<ReviewPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/not-found" element={<NotFoundPage />} />
        <Route path="/booked-ticket" element={<BookedTicketPage />} />
        <Route path="*" element={<Navigate to="/not-found" replace />} />
      </Routes>
    

      {location.pathname !== '/' && location.pathname !== '/not-found' && <Footer /> }
    </div>
  )
}

export default App

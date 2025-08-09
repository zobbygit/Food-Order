import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Header from './components/Header';
import Cards from './components/Cards';
import CardsDetails from './components/CardsDetails';
import CheckoutPage from './components/CheckoutPage';
import PaymentPage from './components/PaymentPage';
import SuccessPage from './components/SuccessPage';
import OrderSummaryPage from './components/OrderSummaryPage';
import Login from './components/Login';
import Signup from './components/Signup';
import ProtectedRoute from './ProtectedRoute';

function App() {
  const location = useLocation();
  const hideHeader = location.pathname === "/login" || location.pathname === "/signup";

  return (
    <>
      {!hideHeader && <Header />}

      <div className="main-content">
        
        <Routes>
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes */}
          <Route path="/" element={<ProtectedRoute><Cards /></ProtectedRoute>} />
          <Route path="/cart/:id" element={<ProtectedRoute><CardsDetails /></ProtectedRoute>} />
          <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
          <Route path="/payment" element={<ProtectedRoute><PaymentPage /></ProtectedRoute>} />
          <Route path="/success" element={<ProtectedRoute><SuccessPage /></ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute><OrderSummaryPage /></ProtectedRoute>} />

          {/* Redirect any unknown route to login */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </>
  );
}

export default App;

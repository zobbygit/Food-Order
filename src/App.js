import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route, useLocation } from "react-router-dom";

import Header from './components/Header';
import Cards from './components/Cards';
import CardsDetails from './components/CardsDetails';
import CheckoutPage from './components/CheckoutPage';
import PaymentPage from './components/PaymentPage';
import SuccessPage from './components/SuccessPage';
import OrderSummaryPage from './components/OrderSummaryPage';
import Signup from "./components/Signup";
import Login from "./components/Login";
import ProtectedRoutes from './ProtectedRoutes';
import { useSelector } from 'react-redux';

function App() {
  const location = useLocation();
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);

  return (
    <>
      {/* ✅ Show Header only if user is logged in */}
      {isAuthenticated && <Header />}

      <div className={location.pathname === "/" ? "main-content" : ""}>
        <Routes>
          {/* ❌ These should be outside protection */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          {/* ✅ Protected Routes Start */}
          <Route
            path="/"
            element={
              <ProtectedRoutes>
                <Cards />
              </ProtectedRoutes>
            }
          />
          <Route
            path="/cart/:id"
            element={
              <ProtectedRoutes>
                <CardsDetails />
              </ProtectedRoutes>
            }
          />
          <Route
            path="/checkout"
            element={
              <ProtectedRoutes>
                <CheckoutPage />
              </ProtectedRoutes>
            }
          />
          <Route
            path="/payment"
            element={
              <ProtectedRoutes>
                <PaymentPage />
              </ProtectedRoutes>
            }
          />
          <Route
            path="/success"
            element={
              <ProtectedRoutes>
                <SuccessPage />
              </ProtectedRoutes>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoutes>
                <OrderSummaryPage />
              </ProtectedRoutes>
            }
          />
          {/* ✅ Optional: Handle unknown routes */}
          <Route path="*" element={<Login />} />
        </Routes>
      </div>
    </>
  );
}

export default App;

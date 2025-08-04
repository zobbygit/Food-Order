import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header'
import {Routes,Route,useLocation} from "react-router-dom";
import Cards from './components/Cards';
import CardsDetails from './components/CardsDetails';
import CheckoutPage from './components/CheckoutPage';
import PaymentPage from './components/PaymentPage';
import SuccessPage from './components/SuccessPage';
import OrderSummaryPage from './components/OrderSummaryPage';



function App() {
  const location = useLocation();

  
  const isHomePage = location.pathname === "/";
  return (
   <>

<Header/>
 <div className={isHomePage ? "main-content" : ""}>
 <Routes>
     <Route path='/' element={<Cards />} />
     <Route path='/cart/:id' element={<CardsDetails />} />
  <Route path="/checkout" element={<CheckoutPage />} />
  <Route path="/payment" element={<PaymentPage />} />
<Route path="/success" element={<SuccessPage />} />
<Route path="/orders" element={<OrderSummaryPage />} />

   </Routes>
   </div>
   </>
  );
}

export default App;


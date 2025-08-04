import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { EMPTY, SAVE_ORDER } from '../redux/actions/action';


const PaymentPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cartreducer.carts);

  const total = cartItems.reduce((acc, item) => acc + item.price * item.qnty, 0);

const handlePayment = () => {
  const order = {
    id: Date.now(),
    items: cartItems,
    total: total,
    date: new Date().toLocaleString()
  };

  dispatch(SAVE_ORDER(order));   
  dispatch(EMPTY());             

  setTimeout(() => {
    navigate('/success');
  }, 1000);
};

  return (
    <div className="page-background">
      <div className="container mt-5">
        <h2 className="text-center mb-4">Total Amount to Pay</h2>

        <div className="text-center">
          <h4 className="mb-4">Total Amount to Pay: <span className="text-success">₹{total}</span></h4>

          <button className="btn btn-primary px-4 py-2" onClick={handlePayment}>
            Pay ₹{total}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;

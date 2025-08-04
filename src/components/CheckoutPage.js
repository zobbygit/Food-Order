import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Table from 'react-bootstrap/Table';
import { useNavigate } from 'react-router-dom';
import { ADD, REMOVE, DLT } from '../redux/actions/action';
import './style.css';

const CheckoutPage = () => {
  const cartItems = useSelector((state) => state.cartreducer.carts);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.qnty, 0);

  const increment = (item) => {
    dispatch(ADD(item));
  };

  const decrement = (item) => {
    if (item.qnty <= 1) {
      dispatch(DLT(item.id));
    } else {
      dispatch(REMOVE(item));
    }
  };

  return (
    <div className="page-background"> {/* 🌈 Background wrapper */}
      <div className="container mt-5">
        <h2 className="text-center mb-4">Checkout Summary</h2>

        {cartItems.length === 0 ? (
          <div className="text-center">
            <h4>Your cart is empty.</h4>
            <button className="btn btn-primary mt-3" onClick={() => navigate("/")}>
              Go to Home
            </button>
          </div>
        ) : (
          <div className="checkout-table">
            <Table striped bordered hover responsive>
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Image</th>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>
                      <img
                        src={item.imgdata}
                        alt=""
                        style={{
                          width: "60px",
                          height: "60px",
                          objectFit: "cover",
                          borderRadius: "5px",
                        }}
                      />
                    </td>
                    <td>{item.rname}</td>
                    <td>
                      <div className="d-flex align-items-center justify-content-center gap-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => decrement(item)}
                        >
                          −
                        </button>
                        <span>{item.qnty}</span>
                        <button
                          className="btn btn-sm btn-outline-success"
                          onClick={() => increment(item)}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td>₹{item.price}</td>
                    <td>₹{item.price * item.qnty}</td>
                  </tr>
                ))}
                <tr>
                  <td colSpan="5" className="text-end">
                    <strong>Total:</strong>
                  </td>
                  <td>
                    <strong>₹{totalPrice}</strong>
                  </td>
                </tr>
              </tbody>
            </Table>

            <div className="d-flex justify-content-end gap-3 mt-4">
              <button className="btn btn-secondary" onClick={() => navigate("/")}>
                Cancel
              </button>
           <button className="btn btn-success" onClick={() => navigate("/payment")}>Confirm Order</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;

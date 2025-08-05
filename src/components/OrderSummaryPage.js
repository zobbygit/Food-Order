import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

const OrderSummaryPage = () => {
  const orders = useSelector((state) => state.cartreducer.orders);
  const dispatch = useDispatch();

  // Remove specific order
  const removeOrder = (orderId) => {
    const updatedOrders = orders.filter(order => order.id !== orderId);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    dispatch({ type: "REMOVE_ORDER", payload: updatedOrders });
  };

  return (
    <div className="page-background">
      <div className="container mt-5">
        <h2 className="text-center mb-4">My Orders</h2>

        {orders.length === 0 ? (
          <p className="text-center">No orders placed yet.</p>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="card p-3 mb-4 shadow-sm">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h5>Order ID: {order.id}</h5>
                  <p><b>Date:</b> {order.date}</p>
                  <p><b>Total:</b> ₹{order.total}</p>
                </div>

                {/* ✅ Remove Order Button */}
                <button
                  className="btn btn-danger"
                  onClick={() => removeOrder(order.id)}
                >
                  Remove Order
                </button>
              </div>

              <hr />
              <ul className="list-group">
                {order.items.map((item) => (
                  <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                    <div>{item.rname} x {item.qnty}</div>
                    <span>₹{item.price * item.qnty}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default OrderSummaryPage;

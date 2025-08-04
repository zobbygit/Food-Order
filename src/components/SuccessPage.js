// src/components/SuccessPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

const SuccessPage = () => {
  const navigate = useNavigate();

  return (
    <div className="page-background">
      <div className="container mt-5 text-center">
        <h2 className="text-success">✅ Payment Successful!</h2>
        <p className="lead mt-3">Your order has been placed.</p>
        <button className="btn btn-success mt-4" onClick={() => navigate("/")}>
          Go Back to Home
        </button>
      </div>
    </div>
  );
};

export default SuccessPage;

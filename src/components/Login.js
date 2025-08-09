import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      setError("No account found. Please sign up first.");
      return;
    }

    if (savedUser.email === email && savedUser.password === password) {
      localStorage.setItem("isLoggedIn", true);
      navigate("/");
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div
      className="container mt-5"
      style={{
        maxWidth: "400px",
        backgroundColor: "#e6f4ea",    // very light green background
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(46, 204, 113, 0.3)", // soft green shadow
      }}
    >
      <h2
        className="text-center"
        style={{ color: "#2ecc71", fontWeight: "700", marginBottom: "20px" }} // nice green heading
      >
        Login
      </h2>
      {error && (
        <p className="text-center" style={{ color: "#e74c3c", fontWeight: "600" }}>
          {error}
        </p>
      )}
      <form onSubmit={handleLogin}>
        <div className="mb-3">
          <label style={{ fontWeight: "600", color: "#27ae60" }}>Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ borderColor: "#27ae60" }}
          />
        </div>
        <div className="mb-3">
          <label style={{ fontWeight: "600", color: "#27ae60" }}>Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ borderColor: "#27ae60" }}
          />
        </div>
        <button
          type="submit"
          className="btn w-100"
          style={{
            backgroundColor: "#009874",
            borderColor: "#009874",
            fontWeight: "700",
            fontSize: "1.1rem",
            transition: "background-color 0.3s ease",
            color: "white",
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#2ecc71")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#27ae60")}
        >
          Login
        </button>
      </form>
      <p className="mt-3 text-center" style={{ color: "#27ae60" }}>
        Don't have an account? <Link to="/signup" style={{ color: "#145a32", fontWeight: "600" }}>Signup</Link>
      </p>
    </div>
  );
};

export default Login;

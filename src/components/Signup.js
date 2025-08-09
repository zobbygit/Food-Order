import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState(""); // new username state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    if (!username || !email || !password) {
      setError("Please fill all fields.");
      return;
    }

    // Save user in localStorage with username
    localStorage.setItem("user", JSON.stringify({ username, email, password }));
    setError("");
    navigate("/login");
  };

  return (
    <div
      className="container mt-5"
      style={{
        maxWidth: "400px",
        backgroundColor: "#e6f4ea",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(46, 204, 113, 0.3)",
      }}
    >
      <h2
        className="text-center"
        style={{ color: "#2ecc71", fontWeight: "700", marginBottom: "20px" }}
      >
        Signup
      </h2>
      {error && (
        <p
          className="text-center"
          style={{ color: "#e74c3c", fontWeight: "600" }}
        >
          {error}
        </p>
      )}
      <form onSubmit={handleSignup}>
        <div className="mb-3">
          <label style={{ fontWeight: "600", color: "#27ae60" }}>
            Username
          </label>
          <input
            type="text"
            className="form-control"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{ borderColor: "#27ae60" }}
          />
        </div>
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
          <label style={{ fontWeight: "600", color: "#27ae60" }}>
            Password
          </label>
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
          onMouseOver={(e) =>
            (e.currentTarget.style.backgroundColor = "#2ecc71")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.backgroundColor = "#27ae60")
          }
        >
          Signup
        </button>
      </form>
      <p className="mt-3 text-center" style={{ color: "#27ae60" }}>
        Already have an account?{" "}
        <Link to="/login" style={{ color: "#145a32", fontWeight: "600" }}>
          Login
        </Link>
      </p>
    </div>
  );
};

export default Signup;

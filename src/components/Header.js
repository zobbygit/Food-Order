import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import Badge from "@mui/material/Badge";
import Nav from "react-bootstrap/Nav";
import Menu from "@mui/material/Menu";
import Table from 'react-bootstrap/Table';
import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { DLT } from '../redux/actions/action';
import Button from "react-bootstrap/Button";

const Header = () => {
  // 1. Hooks - ALWAYS on top before any return
  const location = useLocation();

  const [visible, setVisible] = useState(false);
  const [price, setPrice] = useState(0);
  const getdata = useSelector((state) => state.cartreducer.carts);
  const dispatch = useDispatch();

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  useEffect(() => {
    setVisible(true);
  }, []);

  useEffect(() => {
    let totalPrice = 0;
    getdata.forEach((ele) => {
      totalPrice += ele.price * ele.qnty;
    });
    setPrice(totalPrice);
  }, [getdata]);

  // 2. Conditional return - hide Header on login/signup
  if (location.pathname === "/login" || location.pathname === "/signup") {
    return null;
  }

  // 3. Event handlers
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const dlt = (id) => {
    dispatch(DLT(id));
  };

  // 4. JSX with fade-in animation
  return (
    <div style={{
      opacity: visible ? 1 : 0,
      transition: "opacity 0.5s ease-in-out"
    }}>
      <Button
        variant="danger"
        size="sm"
        className="ms-3 px-3 py-1 rounded-pill"
        onClick={() => {
          localStorage.removeItem("isLoggedIn");
          localStorage.removeItem("user");
          window.location.href = "/login";
        }}
      >
        <i className="fa-solid fa-right-from-bracket me-2"></i>
        Logout
      </Button>

      <Navbar bg="dark" data-bs-theme="dark" style={{ height: "60px" }}>
        <Container>
          <NavLink to="/" className="text-decoration-none text-light mx-3">
            Add to cart
          </NavLink>
          <Nav className="me-auto">
            <NavLink to="/" className="text-decoration-none text-light">
              Home
            </NavLink>
            <NavLink to="/orders" className="text-decoration-none text-light mx-2">
              My Orders
            </NavLink>
          </Nav>

          <Badge
            badgeContent={getdata.length}
            color="primary"
            id="basic-button"
            aria-controls={open ? "basic-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={open ? "true" : undefined}
            onClick={handleClick}
          >
            <i className="fa-solid fa-cart-shopping text-light" style={{ fontSize: 25, cursor: "pointer" }}></i>
          </Badge>
        </Container>
        <Menu
          id="basic-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          MenuListProps={{
            "aria-labelledby": "basic-button",
          }}
        >
          {getdata.length ? (
            <div className="card_details" style={{ width: "24rem", padding: 20 }}>
              <Table>
                <thead>
                  <tr>
                    <th>Photos</th>
                    <th>Restaurant Name</th>
                  </tr>
                </thead>
                <tbody>
                  {getdata.map((e) => (
                    <tr key={e.id}>
                      <td>
                        <NavLink to={`/cart/${e.id}`} onClick={handleClose}>
                          <img src={e.imgdata} style={{ width: "5rem", height: "5rem" }} alt="" />
                        </NavLink>
                      </td>
                      <td>
                        <p>{e.rname}</p>
                        <p>Price :₹{e.price}</p>
                        <p>Quantity : {e.qnty}</p>
                        <p
                          style={{ color: "red", fontSize: 20, cursor: "pointer" }}
                          onClick={() => dlt(e.id)}
                        >
                          <i className='fas fa-trash smalltrash'></i>
                        </p>
                        <td
                          className='mt-5'
                          style={{ color: "red", fontSize: 20, cursor: "pointer" }}
                          onClick={() => dlt(e.id)}
                        >
                          <i className='fas fa-trash largetrash'></i>
                        </td>
                      </td>
                    </tr>
                  ))}
                  <p className='text-center'><b>Total</b>: {price}</p>
                </tbody>
              </Table>
            </div>
          ) : (
            <div
              className="card_details d-flex justify-content-center align-items-center"
              style={{ width: "24rem", padding: 10, position: "relative" }}
            >
              <i
                className="fas fa-close smallclose"
                onClick={handleClose}
                style={{ position: "absolute", top: 2, right: 20, fontSize: 23, cursor: "pointer" }}
              ></i>
              <p style={{ fontSize: 27 }}>Your cart is empty</p>
              <img
                src="https://react-redux-cart-youtube.netlify.app/cart.gif"
                alt=""
                className="emptycart_img"
                style={{ width: "5rem", padding: 10 }}
              />
            </div>
          )}
        </Menu>
      </Navbar>
    </div>
  );
};

export default Header;

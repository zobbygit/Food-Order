import React, { useEffect, useState } from 'react'
import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import Badge from "@mui/material/Badge";
import Nav from "react-bootstrap/Nav";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
// import { NavLink } from "react-bootstrap";
import CartGif from './cart.gif';
import {useDispatch, useSelector} from 'react-redux';
import Table from 'react-bootstrap/Table';
import { NavLink } from 'react-router-dom';
import { DLT } from '../redux/actions/action';



const Header = () => {
  const [price,SetPrice]=useState(0);

const getdata = useSelector((state) => state.cartreducer.carts);
console.log(getdata);

const dispatch=useDispatch();
const auth = useSelector(state => state.auth);


  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

const dlt=(id)=>{
  dispatch(DLT(id))
}
const total=()=>{
  let price=0;
  getdata.map((ele,k)=>{
    price=ele.price *ele.qnty + price
  });
  SetPrice(price)

};
useEffect(()=>{
  total();
},[total])


  return (
    <>
<div className="d-flex align-items-center ms-auto">
  {auth.isAuthenticated ? (
    <button className="btn btn-danger mx-2" onClick={() => dispatch({ type: "LOGOUT" })}>
      Logout
    </button>
  ) : (
    <>
      <NavLink to="/login">
      <button className="btn btn-outline-danger mx-2">Login</button>
      </NavLink>
      <NavLink to="/signup">
        <button className="btn btn-outline-danger mx-2">Signup</button>
      </NavLink>
    </>
  )}
</div>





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
{
  getdata.length ?
  <div className="card_details" style={{width:"24rem" ,padding:20}}> 
<Table>
  <thead>
    <tr>
      <th>Photos</th>
      <th>Restaurant Name </th>
    </tr>
  </thead>

<tbody>
  {
    getdata.map((e)=>{
      return (
<>
<tr>
  <td>
    <NavLink to={`/cart/${e.id}`} onClick={handleClose}>
      <img src={e.imgdata} style={{width:"5rem",height:"5rem"}} alt="" />
    </NavLink>
    
  </td>
  <td>
    <p>{e.rname}</p>
    <p>Price :₹{e.price}</p>
    <p>Quantity : {e.qnty}</p>
    <p style={{color:"red" ,fontSize:20,cursor:"pointer"}} onClick={()=>dlt(e.id)}>
      <i className='fas fa-trash smalltrash'></i>
    </p>
    <td className='mt-5' style={{color:"red" ,fontSize:20,cursor:"pointer" }} onClick={()=>dlt(e.id)}>
      <i className='fas fa-trash largetrash'></i>

    </td>
   
   
  </td>
</tr>


</>


      )
    })
  }
<p className='text-center'><b>Total</b>: {price}</p>

</tbody>




</Table>
  </div>:
   <div className="card_details d-flex justify-content-center align-items-center" style={{width:"24rem",padding:10,position:"relative"}}>
<i className="fas fa-close smallclose "
onClick={handleClose}
style={{position:"absolute" ,top:2,right:20,fontsize:23,cursor:"pointer"}}>
</i>
<p style={{fontSize:27}}>Your cart is empty</p>
<img src="https://react-redux-cart-youtube.netlify.app/cart.gif" alt="" className="emptycart_img" style={{width:"5rem",padding:10}} />
       </div>


}






    
        </Menu>
      </Navbar>
    </>
  )
}

export default Header;

import React, { useState } from 'react'
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import CardsData from './CardsData'
import "./style.css"
import { useDispatch } from 'react-redux'
import { ADD } from '../redux/actions/action'

const Cards = () => {
  const [data, setData] = useState(CardsData);
  const [search, setSearch] = useState("");

  const dispatch = useDispatch();

  const send = (e) => {
    dispatch(ADD(e));
  };

  // Filtered data based on search input
  const filteredData = data.filter((item) =>
    item.rname.toLowerCase().includes(search.toLowerCase()) ||
    item.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className='main-content'>
    <div className="container mt-3">
      <h2 className="text-center">Add to Cart and Place Order from Your Favorite Restaurant</h2>

      {/* ✅ Search Bar */}
      <div className="row mb-4 justify-content-center">
        <div className="col-md-6">
          <input
            type="text"
            placeholder="Search by name or category..."
            className="form-control"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="row d-flex justify-content-center align-items-center">
        {filteredData.length ? (
          filteredData.map((element) => (
            <Card
              key={element.id}
              style={{ width: "22rem", border: "none" }}
              className="mx-2 mt-4 card_style"
            >
              <Card.Img
                variant="top"
                src={element.imgdata}
                style={{ height: "16rem" }}
                className="mt-3"
              />
              <Card.Body>
                <Card.Title>{element.rname}</Card.Title>
                <Card.Text>Price: ₹ {element.price}</Card.Text>
                <div className="button_div d-flex justify-content-center">
                  <Button
                    variant="primary"
                    onClick={() => send(element)}
                    className="col-lg-12"
                  >
                    Add to Cart
                  </Button>
                </div>
              </Card.Body>
            </Card>
          ))
        ) : (
          <h5 className="text-center text-danger mt-4">No items found!</h5>
        )}
      </div>
    </div>
    </div>
  );
};

export default Cards;

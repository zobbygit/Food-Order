import React, { useEffect, useState } from 'react'
import Table from "react-bootstrap/Table";
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { DLT,ADD,REMOVE } from '../redux/actions/action';

const CardsDetails = () => {
const [data,setData]=useState([]);

const {id}=useParams();

const history =useNavigate();
const dispatch=useDispatch();


const getdata = useSelector((state) => state.cartreducer.carts);
// console.log(getdata);


const compare=()=>{
  let comparedata=getdata.filter((e)=>{
    return e.id==id
  });
  setData(comparedata);
}


const send=(e)=>{
  // console.log(e)

dispatch(ADD(e));

}

const dlt=(id)=>{
  dispatch(DLT(id))
  history("/");
}

const remove=(item)=>{
  dispatch(REMOVE(item))
}

const [rating, setRating] = useState(0);
const [comment, setComment] = useState('');
const [reviews, setReviews] = useState([]);

const handleReviewSubmit = (e) => {
  e.preventDefault();

  if (rating === 0 || comment.trim() === '') {
    alert("Please provide a rating and comment.");
    return;
  }

  const newReview = {
    id: Date.now(),
    itemId: id,
    rating,
    comment
  };

  const updatedReviews = [...reviews, newReview];
  setReviews(updatedReviews);
  localStorage.setItem("reviews", JSON.stringify(updatedReviews));

  // Reset
  setRating(0);
  setComment('');
};


useEffect(() => {
  compare();
  const savedReviews = JSON.parse(localStorage.getItem("reviews")) || [];
  setReviews(savedReviews);
}, [id]);




  return (
    <div>
    <div className="container mt-2">
<h2 className='text-center'>
  Items Details page
</h2>
<section className="container mt-3">
<div className="iteamsdetails" >
  

{
  data.map((ele)=>{
    return (
      <>
      
        <div className="items_img">
    <img src={ele.imgdata} alt="" />
  </div>
<div className="details">
<Table>

<tr>
  <td>
  <p><b>Restuarant</b>: {ele.rname}</p>
  <p><b>Price</b>: {ele.price}</p>
  <p><b>Dishes</b>: {ele.address}</p>
  <p><b>Total</b>: ₹{ele.price * ele.qnty}</p>
<div className='mt-5 d-flex justify-content-between align-items-center ' style={{width:100,cursor:"pointer",background:"white",color:"#111"}}>
<span style={{fontSize:24}} onClick={ele.qnty <=1 ? ()=>dlt(ele.id):()=> remove(ele)}>-</span>
<span style={{fontSize:22}}>{ele.qnty}</span>
<span style={{fontSize:24}} onClick={()=>send(ele)}>+</span>
</div>




  </td>

  <td>
    <p><b>Rating :</b> <span className='rating-badge' style={{background:"white",color:"#fff",padding:"2px 5px" , borderRadius:"5px"}}>{ele.rating} ★ </span> </p>
    <p><b>Order Review  :</b> <span >{ele.somedata}</span> </p>
    <p><b>Remove: </b> <span ><i className='fas fa-trash' onClick={()=>dlt(ele.id)} style={{color:"red",fontSize:20,cursor:"pointer"}}>  </i></span> </p>
  </td>
</tr>

</Table>

<hr />
<h5>Add a Review</h5>
<form onSubmit={handleReviewSubmit}>
  <div className="mb-2">
    <label>Rating: </label>
    <select className="form-select w-25" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
      <option value="0">Select</option>
      <option value="1">⭐</option>
      <option value="2">⭐⭐</option>
      <option value="3">⭐⭐⭐</option>
      <option value="4">⭐⭐⭐⭐</option>
      <option value="5">⭐⭐⭐⭐⭐</option>
    </select>
  </div>

  <div className="mb-2">
    <textarea
      className="form-control"
      placeholder="Write your review"
      value={comment}
      onChange={(e) => setComment(e.target.value)}
      rows={3}
    ></textarea>
  </div>

  <button type="submit" className="btn btn-success">Submit Review</button>
</form>

{/* ✅ Show Existing Reviews */}
<div className="mt-4">
  <h5>Reviews:</h5>
  {reviews.filter(r => r.itemId === id).length === 0 ? (
    <p>No reviews yet.</p>
  ) : (
    reviews
      .filter(r => r.itemId === id)
      .map(r => (
        <div key={r.id} className="border p-2 mb-2">
          <p className="mb-1"><b>Rating:</b> {"⭐".repeat(r.rating)}</p>
          <p className="mb-0"><b>Review:</b> {r.comment}</p>
        </div>
      ))
  )}
</div>






</div>


      
      </>
    )
  })
}
  </div>


{
  data.map((ele) => {
    return (
      <>
        {/* ...existing content... */}
        <div className="text-center mt-4">
          <button
            className="btn btn-success"
           onClick={() => history("/checkout")}
          >
            Checkout
          </button>
        </div>
      </>
    );
  })
}




</section>
    </div>
    </div>
    
  )
}

export default CardsDetails
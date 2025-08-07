const INIT_STATE = {
  carts: [],
   orders: JSON.parse(localStorage.getItem("orders")) || []
};
export const cartreducer = (state = INIT_STATE, action) => {
  switch (action.type) {
    case "ADD_CART":
    
    const IteamIndex =state.carts.findIndex((iteam)=> iteam.id === action.payload.id)
    if(IteamIndex>= 0){
        state.carts[IteamIndex].qnty +=1
    }
    else{
        const temp={...action.payload,qnty:1}
        return {
          ...state,
          carts: [...state.carts, temp],
        }
    }
    case "RMV_CART":
      
const data=state.carts.filter((el)=>el.id !==action.payload)
return{
    ...state,
    carts:data
}

case "RMV_ONE":
    const IteamIndex_dec =state.carts.findIndex((iteam)=> iteam.id === action.payload.id);
if(state.carts[IteamIndex_dec].qnty >= 1){
    const dltitem = state.carts[IteamIndex_dec].qnty -= 1
console.log([...state.carts,dltitem])

return {
    ...state,
    carts:[...state.carts]
}



}
else if(state.carts[IteamIndex_dec].qnty ===1){
      
const data=state.carts.filter((el)=>el.id !==action.payload)
return{
    ...state,
    carts:data
}
}

 case "SAVE_ORDER":
      const updatedOrders = [...state.orders, action.payload];
      localStorage.setItem("orders", JSON.stringify(updatedOrders));
      return {
        ...state,
        orders: updatedOrders
      };

case "EMPTY_CART":
      return {
        ...state,
        carts: []
      };



  case "REMOVE_ORDER":
  return {
    ...state,
    orders: action.payload
  };

    default:
      return state;
  }
}

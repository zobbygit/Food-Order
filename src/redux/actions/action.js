export const ADD =(item)=>{
    return {
        type:"ADD_CART",
        payload:item
    }
}
//Remove
export const DLT =(id)=>{
    return {
        type:"RMV_CART",
        payload:id
    }
}
//remove items 
export const REMOVE =(iteam)=>{
    return {
        type:"RMV_ONE",
        payload:iteam
    }
}
export const EMPTY = () => {
  return {
    type: "EMPTY_CART"
  };
  
};

// action.js
export const SAVE_ORDER = (order) => {
  return {
    type: "SAVE_ORDER",
    payload: order
  };
};

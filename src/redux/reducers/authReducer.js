// const INITIAL_STATE = {
//   isAuthenticated: false,
//   user: null
// };

// export const authReducer = (state = INITIAL_STATE, action) => {
//   switch (action.type) {
//     case "LOGIN":
//       return { ...state, isAuthenticated: true, user: action.payload };
//     case "SIGNUP":
//       return { ...state, isAuthenticated: true, user: action.payload };
//     case "LOGOUT":
//       return { ...state, isAuthenticated: false, user: null };
//     default:
//       return state;
//   }
// };
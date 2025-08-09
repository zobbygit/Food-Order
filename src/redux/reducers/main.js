import {combineReducers} from "redux";
import { cartreducer } from "./reducer";
// import { authReducer } from "./authReducer";


const rootred=combineReducers({
    cartreducer,
    // auth: authReducer,


});

export default rootred 
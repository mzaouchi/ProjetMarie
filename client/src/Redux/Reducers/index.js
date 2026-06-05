import {combineReducers} from "redux"
import UserReducer from "./UserReducer"
import ErrorsReducer from "./ErrorsReducer"
import ServiceReducer from "./ServiceReducer"

const rootReducer = combineReducers({UserReducer, ErrorsReducer, ServiceReducer})

export default rootReducer


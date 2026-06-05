import { GETALLSERVICES, GETONESERVICE } from "../ActionsTypes/ServiceTypes"

const initialState = {
   services : [],
   service : {}
}

const ServiceReducer=(state = initialState, action)=>{
    switch (action.type) {
        
       case GETALLSERVICES : return {...state, services : action.payload}
       case GETONESERVICE : return {...state, service : action.payload}
        default: return state
    }
}

export default ServiceReducer
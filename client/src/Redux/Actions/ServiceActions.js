import { GETALLSERVICES, GETONESERVICE } from "../ActionsTypes/ServiceTypes"
import axios from "axios"

export const getAllServices=()=>async(dispatch)=>{
    try {
       const res = await axios.get('/service/GetAllServices')

       dispatch(
        {
            type : GETALLSERVICES, 
            payload : res.data.services
        }
       )
    } catch (error) {
        console.log(error)
    }
}

export const addService=(newService, navigate)=>async(dispatch)=>{
    try {
        await axios.post('/service/AddServicer',newService)

        dispatch(getAllServices())

        navigate('/ServicesList')


    } catch (error) {
        console.log(error)
    }
}

export const getOneService=(id)=>async(dispatch)=>{
    try {
       const res = await axios.get(`/service/GetOneServicer/${id}`)
    
       dispatch(
        {
            type : GETONESERVICE,
            payload : res.data.service
        }
       )
    } catch (error) {
        console.log(error)
    }
}

export const updateService=(id, upService, navigate)=>async(dispatch)=>{
    try {
        await axios.put(`/service/UpdateServicer/${id}`, upService )
  
        dispatch(getAllServices())

        navigate('/ServicesList')
  
    } catch (error) {
        console.log(error)
    }
}

export const deleteService=(id)=>async(dispatch)=>{
    try {
        await axios.delete(`/service/DeleteServicer/${id}`)

        dispatch(getAllServices())
    } catch (error) {
        console.log(error)
    }
}
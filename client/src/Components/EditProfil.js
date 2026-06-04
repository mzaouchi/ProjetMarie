import { useEffect } from 'react';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import {useDispatch, useSelector} from "react-redux"
import { useNavigate } from 'react-router-dom';
import { currentUser, updateUser } from '../Redux/Actions/UserActions';
const EditProfil = () => {

 const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(currentUser())
  },[])

  const user = useSelector(state => state.UserReducer.user)

  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [address, setAdress] = useState(user.address)
  const [telephone, setTelephone] = useState(user.telephone)

  useEffect(()=>{
    setName(user.name)
    setEmail(user.email)
    setAdress(user.address)
    setTelephone(user.telephone)
  },[user])


  const navigate = useNavigate()

  return (
     <Form>
      <Form.Group className="mb-3">
        <Form.Label>Name</Form.Label>
        <Form.Control value={name} onChange={(e)=> setName(e.target.value)} type="text" placeholder="Enter name" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Adresse</Form.Label>
        <Form.Control value={address} onChange={(e)=> setAdress(e.target.value)} type="text" placeholder="Enter adresse" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Téléphone</Form.Label>
        <Form.Control value={telephone} onChange={(e)=> setTelephone(e.target.value)} type="text" placeholder="Enter telephone" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Email address</Form.Label>
        <Form.Control value={email} onChange={(e)=> setEmail(e.target.value)} type="email" placeholder="Enter email" />
      </Form.Group>


    
      <Button onClick={(e)=>{e.preventDefault(); dispatch(updateUser(user._id, {name, email,address,telephone},navigate)) }} variant="primary" type="submit">
        Edit
      </Button>
    </Form>
  )
}

export default EditProfil
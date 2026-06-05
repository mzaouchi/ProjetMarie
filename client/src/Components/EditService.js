import { useEffect } from 'react';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import {useDispatch, useSelector} from "react-redux"
import { useNavigate, useParams } from 'react-router-dom';
import { getOneService, updateService } from '../Redux/Actions/ServiceActions';

const EditService = () => {

const {id} = useParams()

 const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(getOneService(id))
  },[])

  const service = useSelector(state => state.ServiceReducer.service)

  const [title, setTitle] = useState(service.title)
  const [description, setDescription] = useState(service.description)
  const [prix, setPrix] = useState(service.prix)
  const [image, setImage] = useState(service.image)

  useEffect(()=>{
    setTitle(service.title)
    setDescription(service.description)
    setPrix(service.prix)
    setImage(service.image)
  },[service])


  const navigate = useNavigate()

  return (
     <Form>
      <Form.Group className="mb-3">
        <Form.Label>Titre</Form.Label>
        <Form.Control value={title} onChange={(e)=> setTitle(e.target.value)} type="text" placeholder="Enter title" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Description</Form.Label>
        <Form.Control value={description} onChange={(e)=> setDescription(e.target.value)} type="text" placeholder="Enter description" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Prix</Form.Label>
        <Form.Control value={prix} onChange={(e)=> setPrix(e.target.value)} type="number" placeholder="Enter prix" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Image</Form.Label>
        <Form.Control value={image} onChange={(e)=> setImage(e.target.value)} type="email" placeholder="Enter image" />
      </Form.Group>

      <Button onClick={(e)=>{e.preventDefault(); dispatch(updateService(id, {title, description, prix, image}, navigate)) }} variant="primary" type="submit">
        Edit
      </Button>
    </Form>
  )
}

export default EditService
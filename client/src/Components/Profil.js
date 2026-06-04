import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { currentUser } from "../Redux/Actions/UserActions"
import Button from "react-bootstrap/esm/Button"
import { Link } from "react-router-dom"

const Profil = () => {

  const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(currentUser())
  },[])

  const user = useSelector(state => state.UserReducer.user)
  return (
    <div>
      <h1>{user.name}</h1>
      <h2>{user.email}</h2>
      <h2>{user.address}</h2>
      <h2>{user.telephone}</h2>
      <Link to='/EditProfil'><Button>Edit</Button></Link>

    </div>
  )
}

export default Profil
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../Redux/Actions/UserActions';

const NavAuth = () => {

  const token = localStorage.getItem('token')
  const user = useSelector(state => state.UserReducer.user)


  const dispatch = useDispatch()
  const navigate = useNavigate()

  return (
    <Navbar className="custom-navbar" expand="lg">
  <Container>
    <Navbar.Brand as={Link} to="/">
      <img src="/logo.png" alt="Logo" className="logo" />
    </Navbar.Brand>

    <Navbar.Toggle aria-controls="basic-navbar-nav" />

    <Navbar.Collapse id="basic-navbar-nav">
      <Nav className="ms-auto">
        <Nav.Link as={Link} to="/">Home</Nav.Link>
        <Nav.Link as={Link} to="/ServicesList">Services</Nav.Link>
        <Nav.Link as={Link} to="/Contact">Contact</Nav.Link>

        {token && user ? (
          <>
            <Nav.Link as={Link} to="/Profil">Profil</Nav.Link>
            <Nav.Link as={Link} to="/AddService">Ajout Service</Nav.Link>
            <Nav.Link
              onClick={() => {
                dispatch(logout());
                navigate('/');
              }}
            >
              Logout
            </Nav.Link>
          </>
        ) : (
          <Nav.Link as={Link} to="/Login">Login</Nav.Link>
        )}
      </Nav>
    </Navbar.Collapse>
  </Container>
</Navbar>
  )
}

export default NavAuth
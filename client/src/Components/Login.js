import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../Redux/Actions/UserActions';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="login-container">
      <div className="login-card">

        <div className="login-left">
          <h2>Bienvenue 👋</h2>
          <p>
            Connectez-vous pour accéder à votre espace personnel
            et gérer vos services facilement.
          </p>
        </div>

        <div className="login-right">
          <h3 className="login-title">Connexion</h3>

          <Form>
            <Form.Group className="mb-4">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Entrer votre email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Mot de passe</Form.Label>
              <Form.Control
                type="password"
                placeholder="Entrer votre mot de passe"
                onChange={(e) => setPassword(e.target.value)}
              />
            </Form.Group>

            <Button
              className="login-btn"
              type="submit"
              onClick={(e) => {
                e.preventDefault();
                dispatch(login({ email, password }, navigate));
              }}
            >
              Se connecter
            </Button>
          </Form>
        </div>

      </div>
    </div>
  );
};

export default Login;
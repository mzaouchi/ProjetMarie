import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { currentUser } from "../Redux/Actions/UserActions";
import { Link } from "react-router-dom";
import Button from "react-bootstrap/Button";

const Profil = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(currentUser());
  }, []);

  const user = useSelector((state) => state.UserReducer.user);

  return (
    <div className="profile-container">
      <div className="profile-card">

        <div className="profile-header">
          <div className="profile-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>

          <h2>{user?.name}</h2>
          <p>Membre de la plateforme</p>
        </div>

        <div className="profile-info">

          <div className="profile-item">
            <span>Email</span>
            <h5>{user?.email}</h5>
          </div>

          <div className="profile-item">
            <span>Adresse</span>
            <h5>{user?.address}</h5>
          </div>

          <div className="profile-item">
            <span>Téléphone</span>
            <h5>{user?.telephone}</h5>
          </div>

        </div>

        <Link to="/EditProfil">
          <Button className="profile-btn">
            Modifier le profil
          </Button>
        </Link>

      </div>
    </div>
  );
};

export default Profil;
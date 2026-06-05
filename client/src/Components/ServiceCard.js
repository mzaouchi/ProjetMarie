import { useState } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { deleteService } from "../Redux/Actions/ServiceActions";

const ServiceCard = ({ el }) => {
  const [showFullDescription, setShowFullDescription] = useState(false);

  const dispatch = useDispatch();

  const token = localStorage.getItem("token");
  const user = useSelector((state) => state.UserReducer.user);

  const maxLength = 100;

  return (
    <Card className="service-card">
      <div className="service-image-container">
        <Card.Img
          variant="top"
          src={el.image}
          className="service-image"
        />
      </div>

      <Card.Body>
        <Card.Title>{el.title}</Card.Title>

        <Card.Text className="service-description">
          {el.description?.length > maxLength ? (
            <>
              {showFullDescription
                ? el.description
                : `${el.description.slice(0, maxLength)}...`}

              <span
                className="show-more-btn"
                onClick={() =>
                  setShowFullDescription(!showFullDescription)
                }
              >
                {showFullDescription ? " Show less" : " Show more"}
              </span>
            </>
          ) : (
            el.description
          )}
        </Card.Text>

        <h4 className="service-price">{el.prix} DT</h4>

        {token && user && (
          <div className="service-actions">
            <Link to={`/EditService/${el._id}`}>
              <Button variant="outline-danger">
                Modifier
              </Button>
            </Link>

            <Button
              variant="danger"
              onClick={() => dispatch(deleteService(el._id))}
            >
              Supprimer
            </Button>
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default ServiceCard;
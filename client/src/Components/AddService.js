import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addService } from "../Redux/Actions/ServiceActions";

const AddService = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [prix, setPrix] = useState("");
  const [image, setImage] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="service-form-container">
      <div className="service-form-card">

        <div className="service-form-header">
          <h2>Ajouter un Service</h2>
          <p>
            Publiez votre service et rendez-le visible à tous les utilisateurs.
          </p>
        </div>

        <Form>
          <Form.Group className="mb-4">
            <Form.Label>Titre du service</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ex: Développement Web"
              onChange={(e) => setTitle(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={5}
              placeholder="Décrivez votre service..."
              onChange={(e) => setDescription(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>Prix (DT)</Form.Label>
            <Form.Control
              type="number"
              placeholder="Ex: 100"
              onChange={(e) => setPrix(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>URL de l'image</Form.Label>
            <Form.Control
              type="text"
              placeholder="https://..."
              onChange={(e) => setImage(e.target.value)}
            />
          </Form.Group>

          {image && (
            <div className="image-preview">
              <img src={image} alt="preview" />
            </div>
          )}

          <Button
            className="service-submit-btn"
            type="submit"
            onClick={(e) => {
              e.preventDefault();

              dispatch(
                addService(
                  {
                    title,
                    description,
                    prix,
                    image,
                  },
                  navigate
                )
              );
            }}
          >
            Ajouter le service
          </Button>
        </Form>

      </div>
    </div>
  );
};

export default AddService;
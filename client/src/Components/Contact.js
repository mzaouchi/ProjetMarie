import { useState } from "react";
import emailjs from "@emailjs/browser";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

const Contact = () => {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    objet: "",
    probleme: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        formData,
        "YOUR_PUBLIC_KEY"
      )
      .then(() => {
        alert("Message envoyé avec succès !");
        setFormData({
          nom: "",
          email: "",
          telephone: "",
          objet: "",
          probleme: "",
        });
      })
      .catch((err) => {
        console.log(err);
        alert("Erreur lors de l'envoi.");
      });
  };

  return (
    <div className="contact-container">
      <div className="contact-card">
        <div className="contact-header">
          <h2>Contactez-nous</h2>
          <p>
            Une question ou un problème ? Remplissez le formulaire et nous vous
            répondrons rapidement.
          </p>
        </div>

        <Form onSubmit={sendEmail}>
          <div className="contact-grid">
            <Form.Group>
              <Form.Label>Nom complet</Form.Label>
              <Form.Control
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group>
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group>
              <Form.Label>Téléphone</Form.Label>
              <Form.Control
                type="text"
                name="telephone"
                value={formData.telephone}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group>
              <Form.Label>Objet</Form.Label>
              <Form.Control
                type="text"
                name="objet"
                value={formData.objet}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </div>

          <Form.Group className="mt-4">
            <Form.Label>Décrivez votre problème</Form.Label>
            <Form.Control
              as="textarea"
              rows={6}
              name="probleme"
              value={formData.probleme}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Button className="contact-btn mt-4" type="submit">
            Envoyer le message
          </Button>
        </Form>
      </div>
    </div>
  );
};

export default Contact;
import Carousel from 'react-bootstrap/Carousel';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

const Home = () => {
  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Trouvez les meilleurs prestataires de services</h1>
          <p>
            Découvrez des professionnels qualifiés pour répondre à tous vos besoins :
            plomberie, électricité, ménage, informatique, design et bien plus.
          </p>
          <Button variant="danger" size="lg">
            Découvrir les services
          </Button>
        </div>
      </section>

      {/* CAROUSEL */}
      <section className="carousel-section">
        <Carousel>
          <Carousel.Item>
            <img
              className="d-block w-100 carousel-img"
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
              alt="slide 1"
            />
            <Carousel.Caption>
              <h3>Des experts à votre service</h3>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              className="d-block w-100 carousel-img"
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40"
              alt="slide 2"
            />
            <Carousel.Caption>
              <h3>Des prestations de qualité</h3>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              className="d-block w-100 carousel-img"
              src="https://images.unsplash.com/photo-1552664730-d307ca884978"
              alt="slide 3"
            />
            <Carousel.Caption>
              <h3>Rapide et fiable</h3>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </section>

      {/* SERVICES */}
      <section className="services-section">
        <h2>Nos Services</h2>

        <div className="services-grid">

          <Card className="service-card">
            <Card.Body>
              <Card.Title>Plomberie</Card.Title>
              <Card.Text>
                Intervention rapide pour vos réparations et installations.
              </Card.Text>
            </Card.Body>
          </Card>

          <Card className="service-card">
            <Card.Body>
              <Card.Title>Électricité</Card.Title>
              <Card.Text>
                Travaux électriques réalisés par des experts qualifiés.
              </Card.Text>
            </Card.Body>
          </Card>

          <Card className="service-card">
            <Card.Body>
              <Card.Title>Informatique</Card.Title>
              <Card.Text>
                Développement web, maintenance et assistance technique.
              </Card.Text>
            </Card.Body>
          </Card>

          <Card className="service-card">
            <Card.Body>
              <Card.Title>Ménage</Card.Title>
              <Card.Text>
                Des professionnels pour un intérieur impeccable.
              </Card.Text>
            </Card.Body>
          </Card>

        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section">
        <div className="about-content">
          <h2>Qui sommes-nous ?</h2>
          <p>
            Notre plateforme met en relation les clients et les professionnels
            afin de faciliter la recherche de services fiables et de qualité.
            Notre objectif est de garantir une expérience simple, rapide et
            sécurisée.
          </p>
        </div>
      </section>

      {/* WHY US */}
      <section className="why-us">
        <h2>Pourquoi nous choisir ?</h2>

        <div className="why-grid">
          <div>
            <h4>✔ Professionnels vérifiés</h4>
            <p>Des prestataires qualifiés et expérimentés.</p>
          </div>

          <div>
            <h4>✔ Réponse rapide</h4>
            <p>Recevez des offres adaptées à vos besoins.</p>
          </div>

          <div>
            <h4>✔ Service sécurisé</h4>
            <p>Une plateforme fiable et facile à utiliser.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <h4>ServiceConnect</h4>
          <p>La plateforme de référence pour trouver les meilleurs services.</p>
        </div>

        <div>
          <p>📍 Tunis, Tunisie</p>
          <p>📞 +216 12 345 678</p>
          <p>✉ contact@serviceconnect.com</p>
        </div>
      </footer>

    </div>
  );
};

export default Home;
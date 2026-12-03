import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import HomeImageAnimation from '../components/layouts/HomeImageAnimation';

export const Home = () => {
  return (
    <Container className="py-5">
      <Row className="align-items-center g-5">
        {/* Left column: hero text */}
        <Col lg={6}>
          <h1 className="display-5 fw-bold mb-4">
            <span className="text-primary">One partner</span> for the services your business runs on
          </h1>

          <p>
            Trishrey Global Pvt. Ltd. brings together the practical services that businesses and institutions
            depend on: skilled manpower, security and surveillance, IT hardware, civil construction, event
            management, advertising, and travel. Instead of coordinating a different vendor for every need, you
            work with one accountable team.
          </p>

          <p>
            We begin by understanding what you actually need, agree the scope and pricing with you up front, and
            stay involved until the work is done properly.
          </p>

          <ul className="fw-medium ps-3 mb-4">
            <li>One point of contact for multiple services</li>
            <li>Clear scope and pricing before work begins</li>
            <li>Responsive support after delivery</li>
          </ul>

          <div className="d-flex flex-wrap gap-3">
            <Link to="/services" className="btn btn-primary btn-lg">
              Explore Services
            </Link>
            <Link to="/contact" className="btn btn-accent btn-lg">
              Book a Consultation
            </Link>
          </div>
        </Col>

        {/* Right column: image animation */}
        <Col lg={6}>
          <HomeImageAnimation />
        </Col>
      </Row>
    </Container>
  );
};

export default Home;
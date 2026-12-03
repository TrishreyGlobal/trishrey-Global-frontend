import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Accordion from 'react-bootstrap/Accordion';

// TODO: replace these placeholders with the real details (later: move to src/data/company.ts
// so the Footer, Contact page and this page all read the same values).
const COMPANY = {
  name: 'Trishrey Global Pvt. Ltd.',
  email: 'info@yourcompany.com',
  phone: '+91 00000 00000',
  address: 'Office address, City, State, PIN',
};

// TODO: move to src/data/services.ts and share with the Services page and the contact form.
// The ids match the ?service= value used by the contact form.
const SERVICES = [
  { id: 'business-services', title: 'Business Services', text: 'Practical support for the day-to-day needs of your business.' },
  { id: 'manpower-solutions', title: 'Manpower Solutions', text: 'Staffing support matched to your requirements.' },
  { id: 'advertisements', title: 'Advertisements', text: 'Promotion and advertising to put your brand in front of customers.' },
  { id: 'event-management', title: 'Event Management', text: 'Planning and execution for corporate and private events.' },
  { id: 'security-surveillance', title: 'Security & Surveillance', text: 'Security personnel and surveillance to protect your premises.' },
  { id: 'it-hardware', title: 'IT Hardware Supply & Services', text: 'Supply, installation and support of computers and IT equipment.' },
  { id: 'civil-construction', title: 'Civil Construction', text: 'Construction and building work, from planning to completion.' },
  { id: 'tour-travel', title: 'Tour & Travel', text: 'Travel planning and bookings for individuals, groups and corporate trips.' },
];

// TODO: confirm each promise with the company before publishing.
const REASONS = [
  { title: 'One point of contact', text: 'Handle several needs with one accountable team instead of coordinating many vendors.' },
  { title: 'Clear scope and pricing', text: 'We agree what will be done, and what it will cost, before work begins.' },
  { title: 'Responsive support', text: 'We stay in touch after delivery, so questions and follow-ups are not left hanging.' },
];

const STEPS = [
  { title: 'Tell us what you need', text: 'Send a consultation request or call us, and choose the service you are interested in.' },
  { title: 'We review and propose', text: 'We understand your requirement and share a clear plan with scope and pricing.' },
  { title: 'We deliver', text: 'Our team carries out the work and keeps you updated along the way.' },
  { title: 'We follow up', text: 'We check that everything meets your expectations and stay available for support.' },
];

const FAQS = [
  {
    q: 'How do I request a service?',
    a: 'Open the Contact page, choose the service you need, and send us your details and a short message. You can also use the "Book" button on any service to start with that service already selected. We will get back to you as soon as possible.',
  },
  {
    q: 'Can I combine more than one service in a single request?',
    a: 'Yes. Mention all the services you need in your message. Working with one team for several needs is exactly what we are set up for.',
  },
  {
    q: 'Will I know the cost before the work starts?',
    a: 'Yes. We discuss your requirement first and agree the scope and pricing with you before any work begins.',
  },
  {
    q: 'What happens to the details I send through the form?',
    a: 'We use your details only to respond to your enquiry.',
  },
];


export const AboutUs = () => {
  return (
    <>
      {/* Intro */}
      <section className="bg-body-tertiary py-5">
        <Container>
          <Row className="justify-content-center text-center">
            <Col lg={8}>
              <h1 className="display-5 mb-3">About {COMPANY.name}</h1>
              <p className="lead mb-0">
                {COMPANY.name} is a multi-service company that helps businesses and institutions get dependable
                support across manpower, security, IT hardware, construction, events, advertising and travel,
                through one accountable team.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Who we are */}
      <section className="py-5">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              <h2 className="mb-3">Who we are</h2>
              <p>
                Our approach is simple: businesses should not have to coordinate a different vendor for every need.
                By bringing several practical services under one roof, we give you a single point of contact, a clear
                scope of work, and a team that stays responsible from the first conversation to the final delivery.
              </p>
              <p className="mb-0">
                We begin by understanding what you actually need, agree the details with you up front, and stay
                involved until the job is done properly.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* What we do */}
      <section className="bg-body-tertiary py-5">
        <Container>
          <h2 className="mb-4 text-center">What we do</h2>
          <Row xs={1} md={2} className="g-4">
            {SERVICES.map((s) => (
              <Col key={s.id}>
                <h3 className="h5 mb-1">{s.title}</h3>
                <p className="mb-1">{s.text}</p>
                <Link to={`/contact?service=${s.id}`}>Book this service →</Link>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Why choose us */}
      <section className="py-5">
        <Container>
          <h2 className="mb-4 text-center">Why choose us</h2>
          <Row xs={1} md={3} className="g-4">
            {REASONS.map((r) => (
              <Col key={r.title}>
                <div className="bg-body-tertiary rounded-4 p-4 h-100 border">
                  <h3 className="h5">{r.title}</h3>
                  <p className="mb-0">{r.text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* How we work */}
      <section className="bg-body-tertiary py-5">
        <Container>
          <h2 className="mb-4 text-center">How we work</h2>
          <Row xs={1} md={2} lg={4} className="g-4">
            {STEPS.map((step, i) => (
              <Col key={step.title}>
                <div className="display-6 fw-bold text-primary">{i + 1}</div>
                <h3 className="h5">{step.title}</h3>
                <p className="mb-0">{step.text}</p>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-5">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              <h2 className="mb-4 text-center">Frequently asked questions</h2>
              <Accordion defaultActiveKey="0">
                {FAQS.map((f, i) => (
                  <Accordion.Item eventKey={String(i)} key={f.q}>
                    <Accordion.Header>{f.q}</Accordion.Header>
                    <Accordion.Body>{f.a}</Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Call to action and contact details */}
      <section className="bg-body-tertiary py-5">
        <Container>
          <Row className="justify-content-center text-center">
            <Col lg={8}>
              <h2 className="mb-3">Ready to talk?</h2>
              <p className="mb-4">Tell us what you need and we will get back to you.</p>
              <Link to="/contact" className="btn btn-accent btn-lg mb-4">
                Book a Consultation
              </Link>
              <p className="mb-1">
                <strong>Email:</strong> <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </p>
              <p className="mb-1">
                <strong>Phone:</strong> <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`}>{COMPANY.phone}</a>
              </p>
              <p className="mb-0">
                <strong>Address:</strong> {COMPANY.address}
              </p>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}




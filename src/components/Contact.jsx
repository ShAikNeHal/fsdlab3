import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-5" style={{ backgroundColor: '#ffffff' }}>
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <div className="text-center mb-5">
              <h2 className="display-5 fw-bold mb-3">Get In Touch</h2>
              <div style={{ height: '4px', width: '60px', backgroundColor: '#FF6B6B', margin: '0 auto', borderRadius: '2px' }}></div>
              <p className="text-muted mt-4 fs-5">Have a project in mind or want to collaborate? Let's talk about it.</p>
            </div>
            <Form onSubmit={handleSubmit} className="p-4 p-md-5 bg-white rounded-4 shadow" style={{ border: '1px solid rgba(0,0,0,0.05)' }}>
              <Form.Group className="mb-4" controlId="formName">
                <Form.Label className="fw-semibold">Name</Form.Label>
                <Form.Control type="text" placeholder="John Doe" size="lg" className="bg-light border-0 px-4 py-3" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
              </Form.Group>
              <Form.Group className="mb-4" controlId="formEmail">
                <Form.Label className="fw-semibold">Email address</Form.Label>
                <Form.Control type="email" placeholder="john@example.com" size="lg" className="bg-light border-0 px-4 py-3" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
              </Form.Group>
              <Form.Group className="mb-4" controlId="formMessage">
                <Form.Label className="fw-semibold">Message</Form.Label>
                <Form.Control as="textarea" rows={5} placeholder="How can I help you?" size="lg" className="bg-light border-0 px-4 py-3" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} required />
              </Form.Group>
              <Button variant="primary" type="submit" size="lg" className="w-100 py-3 rounded-pill border-0 fw-bold" style={{ background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)', transition: 'opacity 0.3s' }} onMouseOver={(e) => e.currentTarget.style.opacity = 0.9} onMouseOut={(e) => e.currentTarget.style.opacity = 1}>
                Send Message
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;

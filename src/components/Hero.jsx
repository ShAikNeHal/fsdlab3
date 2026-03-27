import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

const Hero = () => {
  return (
    <section id="home" className="d-flex align-items-center" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #1A1A2E 0%, #16213E 100%)', color: 'white', paddingTop: '80px' }}>
      <Container>
        <Row className="align-items-center">
          <Col md={7} className="mb-5 mb-md-0">
            <h1 className="display-3 fw-bolder mb-3" style={{ animation: 'fadeIn 1s ease-in' }}>
              Building <span style={{ color: '#4ECDC4' }}>Digital</span> Experiences
            </h1>
            <p className="lead mb-4 fw-light" style={{ opacity: 0.8, fontSize: '1.25rem' }}>
              I'm a full-stack developer passionate about creating beautiful, functional, and user-centered digital products.
            </p>
            <Button variant="outline-light" size="lg" className="me-3 px-4 py-2 rounded-pill" style={{ transition: 'all 0.3s ease' }} href="#projects">
              View Work
            </Button>
            <Button variant="primary" size="lg" className="px-4 py-2 rounded-pill border-0" style={{ background: '#FF6B6B', transition: 'all 0.3s ease' }} href="#contact">
              Hire Me
            </Button>
          </Col>
          <Col md={5} className="text-center">
            <div className="position-relative">
              <div style={{ width: '100%', paddingTop: '100%', background: 'radial-gradient(circle, #4ECDC4 0%, transparent 70%)', opacity: 0.2, position: 'absolute', top: 0, left: 0, borderRadius: '50%', filter: 'blur(40px)' }}></div>
              <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Coding workspace" className="img-fluid rounded-4 shadow-lg position-relative" style={{ zIndex: 1, transform: 'perspective(1000px) rotateY(-10deg) rotateX(5deg)', transition: 'transform 0.5s ease', cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)'} onMouseOut={(e) => e.currentTarget.style.transform = 'perspective(1000px) rotateY(-10deg) rotateX(5deg)'} />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;

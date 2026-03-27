import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';

const Projects = () => {
  const projects = [
    { title: 'E-Commerce Platform', desc: 'A full-featured online store built with React and Express.', tech: ['React', 'Node.js', 'MongoDB'], img: 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { title: 'Task Manager', desc: 'Real-time collaborative task management tool.', tech: ['Vue', 'Firebase', 'Tailwind'], img: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { title: 'Analytics Dashboard', desc: 'Data visualization dashboard for business intelligence.', tech: ['React', 'D3.js', 'PostgreSQL'], img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' }
  ];

  return (
    <section id="projects" className="py-5" style={{ backgroundColor: '#F9FAFB' }}>
      <Container className="py-5">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold mb-3">Featured Projects</h2>
          <div style={{ height: '4px', width: '60px', backgroundColor: '#4ECDC4', margin: '0 auto', borderRadius: '2px' }}></div>
        </div>
        <Row className="g-4">
          {projects.map((p, idx) => (
            <Col md={4} key={idx}>
              <Card className="h-100 border-0 rounded-4 overflow-hidden project-card bg-white" style={{ transition: 'all 0.3s ease', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                <div style={{ height: '200px', overflow: 'hidden' }}>
                  <Card.Img variant="top" src={p.img} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} className="project-img" />
                </div>
                <Card.Body className="p-4">
                  <Card.Title className="fw-bold fs-4 mb-3">{p.title}</Card.Title>
                  <Card.Text className="text-muted mb-4">{p.desc}</Card.Text>
                  <div>
                    {p.tech.map((t, i) => (
                      <Badge bg="light" text="dark" className="me-2 mb-2 px-3 py-2 rounded-pill border" key={i}>{t}</Badge>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Projects;

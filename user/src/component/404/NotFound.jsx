import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { useSEO } from '../../hooks/useSEO';

const NotFound = () => {
  useSEO();

  const isMobile = window.innerWidth <= 768;

  return (
    <div style={{ minHeight: '100vh', fontFamily: 'Roboto, sans-serif' }}>
      <Container fluid className="min-vh-100 d-flex align-items-center">
        <Row className="w-100 justify-content-center">
          <Col md={8} lg={6} className="text-center">
            <div className="py-5">

              {/* 404 Number */}
              <h1 style={{
                fontSize: isMobile ? '80px' : '120px',
                fontWeight: '700',
                color: '#060E41',
                lineHeight: '1',
                marginBottom: '1rem',
                textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
              }}>
                404
              </h1>

              {/* Main Heading */}
              <h2 style={{
                fontSize: isMobile ? '24px' : '48px',
                fontWeight: '600',
                color: '#060E41',
                marginBottom: '1.5rem',
                lineHeight: '1.2'
              }}>
                Page Not Found
              </h2>

              {/* Description */}
              <p style={{
                fontSize: isMobile ? '14px' : '18px',
                fontWeight: '400',
                color: '#6c6c6c',
                lineHeight: '1.6',
                maxWidth: '500px',
                margin: '0 auto 3rem auto',
                padding: isMobile ? '0 1rem' : '0'
              }}>
                Sorry, the page you are looking for doesn't exist or has been moved.
                Let's get you back on track!
              </p>

              {/* Action Buttons */}
              <div className="d-flex justify-content-center flex-wrap" style={{
                flexDirection: isMobile ? 'column' : 'row',
                alignItems: 'center',
                gap: isMobile ? '1rem' : '1.5rem'
              }}>
                {/* Primary - Go Home */}
                <Link
                  to="/"
                  style={{
                    background: 'linear-gradient(90deg, #0C138E, #4C57C9)',
                    color: '#fff',
                    fontWeight: '600',
                    fontSize: isMobile ? '16px' : '18px',
                    border: 'none',
                    borderRadius: '8px',
                    padding: isMobile ? '12px 24px' : '12px 32px',
                    textDecoration: 'none',
                    boxShadow: '0 2px 8px rgba(12,19,142,0.25)',
                    transition: 'all 0.3s ease',
                    display: 'inline-block',
                    width: isMobile ? '200px' : 'auto',
                    textAlign: 'center'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'linear-gradient(90deg, #4C57C9, #0C138E)';
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 4px 14px rgba(12,19,142,0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'linear-gradient(90deg, #0C138E, #4C57C9)';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 2px 8px rgba(12,19,142,0.25)';
                  }}
                >
                  Go Home
                </Link>

                {/* Secondary - Our Services */}
                <Link
                  to="/services"
                  style={{
                    background: 'transparent',
                    color: '#060E41',
                    fontWeight: '600',
                    fontSize: isMobile ? '16px' : '18px',
                    border: '2px solid #060E41',
                    borderRadius: '8px',
                    padding: isMobile ? '10px 22px' : '10px 30px',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    display: 'inline-block',
                    width: isMobile ? '200px' : 'auto',
                    textAlign: 'center'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#060E41';
                    e.target.style.color = '#fff';
                    e.target.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.color = '#060E41';
                    e.target.style.transform = 'translateY(0)';
                  }}
                >
                  Our Services
                </Link>

                {/* Outline - About Us */}
                <Link
                  to="/about"
                  style={{
                    background: 'transparent',
                    color: '#060E41',
                    fontWeight: '600',
                    fontSize: isMobile ? '16px' : '18px',
                    border: '2px solid #060E41',
                    borderRadius: '8px',
                    padding: isMobile ? '10px 22px' : '10px 30px',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    display: 'inline-block',
                    width: isMobile ? '200px' : 'auto',
                    textAlign: 'center'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#060E41';
                    e.target.style.color = '#fff';
                    e.target.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.color = '#060E41';
                    e.target.style.transform = 'translateY(0)';
                  }}
                >
                  About Us
                </Link>
              </div>

              {/* Help Card */}
              <div style={{
                marginTop: '3rem',
                padding: isMobile ? '1.5rem' : '2rem',
                background: '#F6FCFF',
                borderRadius: '16px',
                boxShadow: 'rgba(0,0,0,0.1) 0px 0px 5px 0px, rgba(0,0,0,0.1) 0px 0px 1px 0px',
                maxWidth: '600px',
                margin: '3rem auto 0 auto',
                borderTop: '3px solid #060E41'
              }}>
                <h4 style={{
                  fontSize: isMobile ? '20px' : '24px',
                  fontWeight: '600',
                  color: '#060E41',
                  marginBottom: '1rem'
                }}>
                  Need Help?
                </h4>
                <p style={{
                  fontSize: isMobile ? '14px' : '16px',
                  color: '#6c6c6c',
                  marginBottom: '0',
                  lineHeight: '1.5'
                }}>
                  If you believe this is an error, please contact our support team or
                  try searching for what you're looking for.
                </p>
              </div>

            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default NotFound;

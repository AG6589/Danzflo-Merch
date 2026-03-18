import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
    return (
        <footer>
            <Container>
                <Row>
                    <Col className='text-center py-5' style={{ color: 'var(--text-light)', opacity: 0.6 }}>
                        <p className='mb-2' style={{ letterSpacing: '2px', fontWeight: 600, color: '#fff' }}>DANZFLO MERCH</p>
                        <p className='small'>&copy; {new Date().getFullYear()} Danzflo Merch. All rights reserved.</p>
                        <div className='mt-3 d-flex justify-content-center gap-3'>
                            <a href='#' className='text-light'><i className='fab fa-instagram'></i></a>
                            <a href='#' className='text-light'><i className='fab fa-twitter'></i></a>
                            <a href='#' className='text-light'><i className='fab fa-facebook'></i></a>
                        </div>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;

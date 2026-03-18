import React, { useEffect } from 'react';
import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { clearCart } from '../redux/slices/cartSlice';

const Success = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(clearCart());
    }, [dispatch]);

    return (
        <Container className='text-center fade-in' style={{ marginTop: '10rem' }}>
            <div className='success-icon mb-4'>
                <i className='fas fa-check-circle fa-7x' style={{ color: 'var(--success)', filter: 'drop-shadow(0 0 15px rgba(0, 176, 155, 0.5))' }}></i>
            </div>
            <h1 className='display-4 mb-3'>Payment Successful!</h1>
            <p className='lead mb-5' style={{ color: 'var(--text-light)', opacity: 0.8 }}>
                Thank you for your purchase. Your order has been placed successfully and is being processed.
            </p>
            <div className='d-flex justify-content-center gap-3'>
                <Button variant='primary' size='lg' onClick={() => navigate('/orders')}>
                    View My Orders
                </Button>
                <Button variant='light' size='lg' onClick={() => navigate('/')}>
                    Continue Shopping
                </Button>
            </div>
        </Container>
    );
};

export default Success;

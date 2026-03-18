import React, { useState, useEffect } from 'react';
import { Form, Button, Col, Row, Card } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { savePaymentMethod, clearCart } from '../redux/slices/cartSlice';
import axios from 'axios';
import { toast } from 'react-toastify';

const Payment = () => {
    const cart = useSelector((state) => state.cart);
    const { shippingAddress, cartItems, totalPrice } = cart;
    const { user, token } = useSelector((state) => state.auth);

    const [paymentMethod, setPaymentMethod] = useState('Card');
    const [showQR, setShowQR] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (!shippingAddress.address) {
            navigate('/checkout');
        }
    }, [shippingAddress, navigate]);

    const submitHandler = async (e) => {
        e.preventDefault();
        
        if (paymentMethod === 'QR' && !showQR) {
            setShowQR(true);
            return;
        }

        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            // Save order to backend
            const orderData = {
                orderItems: cartItems.map(item => ({
                    name: item.title,
                    qty: item.quantity,
                    image: item.image,
                    price: item.price,
                    product: item.product
                })),
                shippingAddress,
                paymentMethod,
                totalPrice,
            };

            const { data } = await axios.post('http://localhost:5000/api/orders', orderData, config);

            if (paymentMethod === 'Card') {
                // If card, redirect to stripe checkout session
                const res = await axios.post('http://localhost:5000/api/payment/create-checkout-session', {
                    cartItems
                }, config);

                if (res.data.url) {
                    window.location.href = res.data.url;
                }
            } else {
                // For QR and Cash, just confirm order
                toast.success('Order placed successfully!');
                navigate(`/success`);
            }

        } catch (error) {
            toast.error(error.response?.data?.message || 'Payment processing failed');
            console.error(error);
        }
    };

    return (
        <Row className='justify-content-md-center fade-in'>
            <Col xs={12} md={8}>
                <div className='p-5 card' style={{ marginTop: '2rem' }}>
                    <h1 className='text-center mb-4'>Payment Method</h1>
                    
                    <Form onSubmit={submitHandler}>
                        <Row className='mb-4'>
                            <Col md={4}>
                                <Card 
                                    className={`p-3 text-center cursor-pointer payment-card ${paymentMethod === 'Card' ? 'selected' : ''}`}
                                    onClick={() => { setPaymentMethod('Card'); setShowQR(false); }}
                                    style={{ background: 'rgba(255,255,255,0.05)', border: paymentMethod === 'Card' ? '2px solid var(--primary)' : '1px solid var(--glass-border)' }}
                                >
                                    <i className='fas fa-credit-card fa-3x mb-3 mt-2' style={{ color: 'var(--primary)' }}></i>
                                    <h5>Credit/Debit Card</h5>
                                </Card>
                            </Col>
                            <Col md={4}>
                                <Card 
                                    className={`p-3 text-center cursor-pointer payment-card ${paymentMethod === 'QR' ? 'selected' : ''}`}
                                    onClick={() => setPaymentMethod('QR')}
                                    style={{ background: 'rgba(255,255,255,0.05)', border: paymentMethod === 'QR' ? '2px solid var(--primary)' : '1px solid var(--glass-border)' }}
                                >
                                    <i className='fas fa-qrcode fa-3x mb-3 mt-2' style={{ color: 'var(--secondary)' }}></i>
                                    <h5>QR Code / UPI</h5>
                                </Card>
                            </Col>
                            <Col md={4}>
                                <Card 
                                    className={`p-3 text-center cursor-pointer payment-card ${paymentMethod === 'Cash' ? 'selected' : ''}`}
                                    onClick={() => { setPaymentMethod('Cash'); setShowQR(false); }}
                                    style={{ background: 'rgba(255,255,255,0.05)', border: paymentMethod === 'Cash' ? '2px solid var(--primary)' : '1px solid var(--glass-border)' }}
                                >
                                    <i className='fas fa-money-bill-wave fa-3x mb-3 mt-2' style={{ color: '#00b09b' }}></i>
                                    <h5>Cash on Delivery</h5>
                                </Card>
                            </Col>
                        </Row>

                        {showQR && paymentMethod === 'QR' && (
                            <div className='text-center mb-4 p-4 rounded' style={{ background: 'white' }}>
                                <img 
                                    src="/payment-qr-code.png" 
                                    alt="Payment QR" 
                                    style={{ width: '250px', height: '250px', borderRadius: '10px' }} 
                                />
                                <p className='text-dark mt-3 mb-0' style={{ fontWeight: '600' }}>Scan to pay with any UPI App</p>
                                <p className='text-muted small'>Scan, Pay, and then Click Confirm Order</p>
                            </div>
                        )}

                        <div className='order-summary mb-4 p-4 rounded' style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)' }}>
                            <h4 className='mb-3'>Order Summary</h4>
                            <div className='d-flex justify-content-between mb-2'>
                                <span>Items Total:</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>
                            <div className='d-flex justify-content-between mb-2'>
                                <span>Shipping:</span>
                                <span className='text-success'>FREE</span>
                            </div>
                            <hr />
                            <div className='d-flex justify-content-between h5 mb-0'>
                                <strong>Total:</strong>
                                <strong style={{ color: 'var(--primary)' }}>${totalPrice.toFixed(2)}</strong>
                            </div>
                        </div>

                        <Button type='submit' variant='primary' className='w-100 py-3 mt-2 h5'>
                            {paymentMethod === 'QR' && !showQR ? 'Generate QR Code' : 'Confirm Order'}
                        </Button>
                    </Form>
                </div>
            </Col>
        </Row>
    );
};

export default Payment;

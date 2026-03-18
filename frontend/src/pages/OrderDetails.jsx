import React, { useEffect, useState } from 'react';
import { Row, Col, ListGroup, Image, Card, Container, Badge } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { toast } from 'react-toastify';

const OrderDetails = () => {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const { token } = useSelector((state) => state.auth);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                };
                const { data } = await axios.get(`http://localhost:5000/api/orders/${id}`, config);
                setOrder(data);
                setLoading(false);
            } catch (error) {
                toast.error(error.response?.data?.message || 'Error fetching order');
                setLoading(false);
            }
        };

        fetchOrder();
    }, [id, token]);

    if (loading) return <Container className="text-center mt-5"><h3>Loading Order Details...</h3></Container>;
    if (!order) return <Container className="text-center mt-5"><h3>Order not found</h3></Container>;

    const getStatusStep = (status) => {
        const steps = ['Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
        return steps.indexOf(status);
    };

    const currentStep = getStatusStep(order.orderStatus);

    return (
        <Container className="fade-in py-5">
            <h2 className="mb-4">Order Tracking: <span className="text-primary">#{order._id}</span></h2>
            
            <Card className="mb-4 p-4 tracking-card">
                <div className="track-container mb-5">
                    <div className="track-bar">
                        <div className="track-progress" style={{ width: `${(currentStep / 3) * 100}%` }}></div>
                    </div>
                    <div className="track-steps d-flex justify-content-between">
                        {['Processing', 'Shipped', 'Out for Delivery', 'Delivered'].map((step, index) => (
                            <div key={step} className={`track-step ${index <= currentStep ? 'active' : ''}`}>
                                <div className="step-circle">
                                    <i className={`fas ${index === 0 ? 'fa-box' : index === 1 ? 'fa-truck' : index === 2 ? 'fa-shipping-fast' : 'fa-check'}`}></i>
                                </div>
                                <span className="step-label">{step}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <Row>
                    <Col md={8}>
                        <ListGroup variant='flush'>
                            <ListGroup.Item className="bg-transparent text-light border-secondary">
                                <h3>Shipping</h3>
                                <p>
                                    <strong>Name: </strong> {order.user.name}
                                </p>
                                <p>
                                    <strong>Email: </strong>{' '}
                                    <a href={`mailto:${order.user.email}`} className="text-info">{order.user.email}</a>
                                </p>
                                <p>
                                    <strong>Address: </strong>
                                    {order.shippingAddress.address}, {order.shippingAddress.city},{' '}
                                    {order.shippingAddress.pincode}
                                </p>
                                <Badge bg={order.orderStatus === 'Delivered' ? 'success' : 'info'} className="p-2 px-3">
                                    {order.orderStatus.toUpperCase()}
                                </Badge>
                            </ListGroup.Item>

                            <ListGroup.Item className="bg-transparent text-light border-secondary">
                                <h3>Payment Method</h3>
                                <p>
                                    <strong>Method: </strong>
                                    {order.paymentMethod}
                                </p>
                                <Badge bg={order.paymentStatus === 'Paid' ? 'success' : 'warning'} className="p-2 px-3">
                                    {order.paymentStatus === 'Paid' ? `PAID` : 'NOT PAID'}
                                </Badge>
                            </ListGroup.Item>

                            <ListGroup.Item className="bg-transparent text-light border-secondary">
                                <h3>Order Items</h3>
                                {order.orderItems.length === 0 ? (
                                    <p>Order is empty</p>
                                ) : (
                                    <ListGroup variant='flush'>
                                        {order.orderItems.map((item, index) => (
                                            <ListGroup.Item key={index} className="bg-transparent text-light border-0 px-0">
                                                <Row className="align-items-center">
                                                    <Col md={1}>
                                                        <Image
                                                            src={item.image}
                                                            alt={item.name}
                                                            fluid
                                                            rounded
                                                        />
                                                    </Col>
                                                    <Col>
                                                        <Link to={`/product/${item.product}`} className="text-decoration-none text-light">
                                                            {item.name}
                                                        </Link>
                                                    </Col>
                                                    <Col md={4}>
                                                        {item.qty} x ${item.price} = ${item.qty * item.price}
                                                    </Col>
                                                </Row>
                                            </ListGroup.Item>
                                        ))}
                                    </ListGroup>
                                )}
                            </ListGroup.Item>
                        </ListGroup>
                    </Col>
                    <Col md={4}>
                        <Card className="bg-dark text-light border-secondary">
                            <ListGroup variant='flush'>
                                <ListGroup.Item className="bg-transparent text-light border-secondary">
                                    <h3>Order Summary</h3>
                                </ListGroup.Item>
                                <ListGroup.Item className="bg-transparent text-light border-secondary">
                                    <Row>
                                        <Col>Items</Col>
                                        <Col>${order.totalPrice.toFixed(2)}</Col>
                                    </Row>
                                </ListGroup.Item>
                                <ListGroup.Item className="bg-transparent text-light border-secondary">
                                    <Row>
                                        <Col>Shipping</Col>
                                        <Col className="text-success">FREE</Col>
                                    </Row>
                                </ListGroup.Item>
                                <ListGroup.Item className="bg-transparent text-light border-secondary">
                                    <Row>
                                        <Col>Total</Col>
                                        <Col className="h4 text-primary">${order.totalPrice.toFixed(2)}</Col>
                                    </Row>
                                </ListGroup.Item>
                            </ListGroup>
                        </Card>
                    </Col>
                </Row>
            </Card>
        </Container>
    );
};

export default OrderDetails;

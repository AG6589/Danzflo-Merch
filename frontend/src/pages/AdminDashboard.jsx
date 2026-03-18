import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Row, Col, Form, Button, Table, Spinner, Alert, Modal } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdminDashboard = () => {
    const { register, handleSubmit, reset } = useForm();
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    
    const { user, token } = useSelector((state) => state.auth);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/login');
            return;
        }

        const fetchData = async () => {
             const config = {
                 headers: { Authorization: `Bearer ${token}` }
             };
             try {
                const [productRes, orderRes] = await Promise.all([
                     axios.get('http://localhost:5000/api/products'),
                     axios.get('http://localhost:5000/api/orders', config)
                ]);
                setProducts(productRes.data);
                setOrders(orderRes.data);
                setLoading(false);
             } catch (error) {
                 console.error(error);
                 setLoading(false);
             }
        };

        fetchData();
    }, [user, navigate, token]);

    const onSubmitProduct = async (data) => {
        const config = {
            headers: { Authorization: `Bearer ${token}` }
        };
        try {
            const res = await axios.post('http://localhost:5000/api/products', data, config);
            setProducts([...products, res.data]);
            setShowModal(false);
            reset();
        } catch (error) {
            console.error('Add product error', error);
        }
    };

    const deleteProduct = async (id) => {
        if (window.confirm('Are you sure?')) {
            const config = {
                headers: { Authorization: `Bearer ${token}` }
            };
            try {
                await axios.delete(`http://localhost:5000/api/products/${id}`, config);
                setProducts(products.filter((p) => p._id !== id));
            } catch (error) {
                 console.error('Delete error', error);
            }
        }
    };

    if (loading) return <Spinner animation='border' />;

    return (
        <Row>
            <Col md={12}>
                <div className='d-flex justify-content-between align-items-center mb-3 mt-3'>
                    <h2>Products</h2>
                    <Button onClick={() => setShowModal(true)}>Add Product</Button>
                </div>
                
                <Modal show={showModal} onHide={() => setShowModal(false)}>
                    <Modal.Header closeButton>
                        <Modal.Title>Add New Product</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Form onSubmit={handleSubmit(onSubmitProduct)}>
                            <Form.Group controlId='title'>
                                <Form.Label>Title</Form.Label>
                                <Form.Control type='text' {...register('title', { required: true })} />
                            </Form.Group>
                            <Form.Group controlId='description'>
                                <Form.Label>Description</Form.Label>
                                <Form.Control as='textarea' {...register('description', { required: true })} />
                            </Form.Group>
                            <Form.Group controlId='price'>
                                <Form.Label>Price</Form.Label>
                                <Form.Control type='number' step='0.01' {...register('price', { required: true })} />
                            </Form.Group>
                            <Form.Group controlId='image'>
                                <Form.Label>Image URL</Form.Label>
                                <Form.Control type='text' {...register('image', { required: true })} />
                            </Form.Group>
                            <Form.Group controlId='category'>
                                <Form.Label>Category</Form.Label>
                                <Form.Control type='text' {...register('category', { required: true })} />
                            </Form.Group>
                            <Form.Group controlId='stock'>
                                <Form.Label>Stock</Form.Label>
                                <Form.Control type='number' {...register('stock', { required: true })} />
                            </Form.Group>
                            <Button type='submit' variant='primary' className='mt-3 w-100'>Submit</Button>
                        </Form>
                    </Modal.Body>
                </Modal>

                <Table striped bordered hover responsive className='table-sm mb-5'>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>NAME</th>
                            <th>PRICE</th>
                            <th>CATEGORY</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product._id}>
                                <td>{product._id}</td>
                                <td>{product.title}</td>
                                <td>${product.price}</td>
                                <td>{product.category}</td>
                                <td>
                                    <Button variant='danger' className='btn-sm' onClick={() => deleteProduct(product._id)}>
                                        <i className='fas fa-trash'></i> Delete
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>

                <h2>All Orders</h2>
                <Table striped bordered hover responsive className='table-sm'>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>USER</th>
                            <th>TOTAL</th>
                            <th>PAYMENT STATUS</th>
                            <th>ORDER STATUS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order._id}>
                                <td>{order._id}</td>
                                <td>{order.user && order.user.name}</td>
                                <td>${order.totalPrice}</td>
                                <td>{order.paymentStatus}</td>
                                <td>{order.orderStatus}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </Col>
        </Row>
    );
};

export default AdminDashboard;

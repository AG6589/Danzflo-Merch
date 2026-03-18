import React, { useEffect, useState } from 'react';
import { Table, Button, Spinner, Alert } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import { clearCart } from '../redux/slices/cartSlice';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { user, token } = useSelector((state) => state.auth);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { search } = useLocation();

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }

        const successPayment = search.includes('success=true');
        if (successPayment) {
            // This is old logic, now handled by Success.jsx
        }

        const fetchOrders = async () => {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                };
                const { data } = await axios.get('http://localhost:5000/api/orders/user', config);
                setOrders(data);
                setLoading(false);
            } catch (err) {
                setError(err.response && err.response.data.message ? err.response.data.message : err.message);
                setLoading(false);
            }
        };

        fetchOrders();
    }, [user, navigate, token, search, dispatch]);

    return (
        <div>
            <h2>My Orders</h2>
            {loading ? (
                <Spinner animation='border' />
            ) : error ? (
                <Alert variant='danger'>{error}</Alert>
            ) : (
                <Table striped bordered hover responsive className='table-sm'>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>PRODUCTS</th>
                            <th>TOTAL</th>
                            <th>PAYMENT STATUS</th>
                            <th>ORDER STATUS</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order._id}>
                                <td>{order._id}</td>
                                <td>{order.orderItems?.map(item => item.name).join(', ') || order.products?.map(p => p.product?.title || 'Unknown').join(', ') || 'No items'}</td>
                                <td>${order.totalPrice}</td>
                                <td>{order.paymentStatus}</td>
                                <td>{order.orderStatus}</td>
                                <td>
                                    <Link to={`/order/${order._id}`}>
                                        <Button variant='primary' size='sm'>Details</Button>
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </div>
    );
};

export default Orders;

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedProduct, setLoading } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Row, Col, Image, ListGroup, Card, Button, Form, Spinner } from 'react-bootstrap';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { selectedProduct: product, loading } = useSelector((state) => state.product);
    const { user, token } = useSelector((state) => state.auth);
    const [qty, setQty] = useState(1);

    useEffect(() => {
        const fetchProduct = async () => {
            dispatch(setLoading(true));
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                };
                const { data } = await axios.get(`http://localhost:5000/api/products/${id}`, config);
                dispatch(setSelectedProduct(data));
            } catch (error) {
                console.error(error);
            } finally {
                dispatch(setLoading(false));
            }
        };

        fetchProduct();
        
        return () => {
             dispatch(setSelectedProduct(null));
        };
    }, [dispatch, id, token]);

    const addToCartHandler = () => {
        if (!user) {
            navigate(`/login?redirect=/product/${id}`);
            return;
        }
        dispatch(addToCart({
            product: product._id,
            title: product.title,
            image: product.image,
            price: product.price,
            stock: product.stock,
            quantity: Number(qty),
        }));
        toast.success('Item added to cart!');
        navigate('/cart');
    };

    if (loading || !product) {
        return (
             <Spinner animation='border' role='status' style={{ width: '100px', height: '100px', margin: 'auto', display: 'block' }}>
                <span className='visually-hidden'>Loading...</span>
            </Spinner>
        );
    }

    if (!user) {
        return (
            <div className='text-center my-5 p-5 card shadow-sm'>
                <h2>Login Required</h2>
                <p className='text-muted mb-4'>You need to be signed in to view product details and purchase items.</p>
                <div className='d-flex justify-content-center gap-3'>
                    <Button variant='outline-primary' onClick={() => navigate(-1)}>Go Back</Button>
                    <Button variant='primary' onClick={() => navigate(`/login?redirect=/product/${id}`)}>Sign In Now</Button>
                </div>
            </div>
        );
    }

    return (
        <div>
            <Button className='btn btn-light my-3' onClick={() => navigate(-1)}>
                Go Back
            </Button>
            <Row>
                <Col md={6}>
                    <Image 
                        src={product.image} 
                        alt={product.title} 
                        fluid 
                        onError={(e) => {
                            e.target.onerror = null; 
                            e.target.src = 'https://placehold.co/1200x1200/221f2f/ffffff?text=' + encodeURIComponent(product.title);
                        }}
                    />
                </Col>
                <Col md={3}>
                    <ListGroup variant='flush'>
                        <ListGroup.Item>
                            <h3>{product.title}</h3>
                        </ListGroup.Item>
                        <ListGroup.Item>Price: ${product.price}</ListGroup.Item>
                        <ListGroup.Item>Description: {product.description}</ListGroup.Item>
                    </ListGroup>
                </Col>
                <Col md={3}>
                    <Card>
                        <ListGroup variant='flush'>
                            <ListGroup.Item>
                                <Row>
                                    <Col>Price:</Col>
                                    <Col>
                                        <strong>${product.price}</strong>
                                    </Col>
                                </Row>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <Row>
                                    <Col>Status:</Col>
                                    <Col>
                                        {product.stock > 0 ? 'In Stock' : 'Out Of Stock'}
                                    </Col>
                                </Row>
                            </ListGroup.Item>

                            {user && product.stock > 0 && (
                                <ListGroup.Item>
                                    <Row>
                                        <Col>Qty</Col>
                                        <Col>
                                            <Form.Control
                                                as='select'
                                                value={qty}
                                                onChange={(e) => setQty(e.target.value)}
                                            >
                                                {[...Array(product.stock).keys()].map((x) => (
                                                    <option key={x + 1} value={x + 1}>
                                                        {x + 1}
                                                    </option>
                                                ))}
                                            </Form.Control>
                                        </Col>
                                    </Row>
                                </ListGroup.Item>
                            )}

                            <ListGroup.Item>
                                <Button
                                    className='btn-block w-100'
                                    type='button'
                                    disabled={product.stock === 0}
                                    onClick={addToCartHandler}
                                >
                                    Add to Cart
                                </Button>
                                <Button
                                    className='btn-block w-100 mt-2'
                                    variant='success'
                                    type='button'
                                    disabled={product.stock === 0}
                                    onClick={() => {
                                        addToCartHandler();
                                        navigate('/checkout');
                                    }}
                                >
                                    Buy Now
                                </Button>
                            </ListGroup.Item>
                        </ListGroup>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default ProductDetails;

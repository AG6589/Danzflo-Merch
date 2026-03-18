import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setProducts, setLoading } from '../redux/slices/productSlice';
import ProductList from '../components/ProductList';
import axios from 'axios';
import { Spinner, Alert, Button, Row, Col } from 'react-bootstrap';

const Home = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { products, loading } = useSelector((state) => state.product);
    const { user, token } = useSelector((state) => state.auth);

    const { search } = useLocation();
    const queryParams = new URLSearchParams(search);
    const keyword = queryParams.get('keyword') || '';
    const category = queryParams.get('category') || '';

    useEffect(() => {
        const fetchProducts = async () => {
            dispatch(setLoading(true));
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                };
                const { data } = await axios.get(
                    `http://localhost:5000/api/products?keyword=${keyword}&category=${category}`,
                    config
                );
                dispatch(setProducts(data));
            } catch (error) {
                console.error(error);
            } finally {
                dispatch(setLoading(false));
            }
        };

        fetchProducts();
    }, [dispatch, keyword, category, token]);

    const categories = ['Clothing', 'Accessories', 'Gadgets'];

    return (
        <div>
            {!user && (
                <div className='login-prompt-card mb-5 p-4 fade-in'>
                    <Row className='align-items-center'>
                        <Col md={8}>
                            <h2 className='mb-2' style={{ fontSize: '1.8rem', background: 'linear-gradient(90deg, #fff, var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                Unlock the Full Experience
                            </h2>
                            <p className='mb-0 text-muted lead' style={{ fontSize: '1rem' }}>
                                Join our community to view exclusive product details, access your cart, and enjoy seamless checkouts.
                            </p>
                        </Col>
                        <Col md={4} className='text-md-end mt-3 mt-md-0'>
                            <Button 
                                variant='primary' 
                                size='lg' 
                                onClick={() => navigate('/login')} 
                                className='px-5 py-3 rounded-pill glow-on-hover'
                            >
                                <i className='fas fa-sign-in-alt me-2'></i> Login / Register
                            </Button>
                        </Col>
                    </Row>
                </div>
            )}

            {!keyword && !category && (
                <div className='hero-section mb-5 p-5 text-center fade-in' style={{ position: 'relative', overflow: 'hidden', borderRadius: '30px' }}>
                    <div className='hero-content' style={{ position: 'relative', zIndex: 2 }}>
                        <h1 className='display-3 mb-3'>DANZFLO MERCH</h1>
                        <p className='lead mb-4' style={{ color: 'var(--text-light)', opacity: 0.8, maxWidth: '600px', margin: '0 auto' }}>
                            Elevate your style with our exclusive collection of premium streetwear and tech accessories.
                        </p>
                        <Button variant='primary' size='lg' onClick={() => navigate('/?category=Clothing')} className='px-5 py-3'>
                            Shop Collection
                        </Button>
                    </div>
                    <div className='hero-glow' style={{ 
                        position: 'absolute', 
                        top: '50%', 
                        left: '50%', 
                        transform: 'translate(-50%, -50%)',
                        width: '150%', 
                        height: '150%', 
                        background: 'radial-gradient(circle, rgba(138, 43, 226, 0.15) 0%, transparent 70%)',
                        zIndex: 1
                    }}></div>
                </div>
            )}
            
            <div className='d-flex flex-wrap gap-2 mb-4'>
                <Button 
                    variant={!new URLSearchParams(search).get('category') ? 'primary' : 'light'} 
                    onClick={() => navigate('/')}
                    className='rounded-pill'
                >
                    All
                </Button>
                {categories.map((cat) => (
                    <Button 
                        key={cat} 
                        variant={new URLSearchParams(search).get('category') === cat ? 'primary' : 'light'} 
                        onClick={() => navigate(`/?category=${cat}`)}
                        className='rounded-pill'
                    >
                        {cat}
                    </Button>
                ))}
            </div>
            <h1>{keyword ? `Search Results for "${keyword}"` : 'Latest Products'}</h1>
            {loading ? (
                <Spinner animation='border' role='status' style={{ width: '100px', height: '100px', margin: 'auto', display: 'block' }}>
                    <span className='visually-hidden'>Loading...</span>
                </Spinner>
            ) : products.length === 0 ? (
                <Alert variant='info'>No products found</Alert>
            ) : (
                <ProductList products={products} />
            )}
        </div>
    );
};

export default Home;

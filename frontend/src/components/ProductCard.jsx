import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);

    const addToCartHandler = (e) => {
        e.preventDefault();
        if (!user) {
            navigate('/login');
            return;
        }
        dispatch(addToCart({
            product: product._id,
            title: product.title,
            image: product.image,
            price: product.price,
            stock: product.stock,
            quantity: 1,
        }));
        toast.success(`${product.title} added!`);
    };

    return (
        <Card className='my-3 p-3 rounded'>
            <Link to={`/product/${product._id}`}>
                <Card.Img 
                    src={product.image} 
                    variant='top' 
                    style={{ height: '230px', objectFit: 'cover' }} 
                    className='rounded-3'
                    onError={(e) => {
                        e.target.onerror = null; 
                        e.target.src = 'https://placehold.co/800x800/221f2f/ffffff?text=' + encodeURIComponent(product.title);
                    }}
                />
            </Link>
            <Card.Body className='px-0'>
                <Link to={`/product/${product._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <Card.Title as='div' className='text-truncate'>
                        <strong>{product.title}</strong>
                    </Card.Title>
                </Link>
                <div className='d-flex justify-content-between align-items-center mt-2 mb-3'>
                    <Card.Text as='h4' className='mb-0'>${product.price}</Card.Text>
                    <span className={product.stock > 0 ? 'text-success small' : 'text-danger small'}>
                        {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                    </span>
                </div>
                <div className='d-flex gap-2'>
                    <Link to={`/product/${product._id}`} className='flex-grow-1'>
                        <Button variant='light' className='w-100'>View</Button>
                    </Link>
                    <Button 
                        variant='primary' 
                        className='flex-grow-1'
                        disabled={product.stock === 0}
                        onClick={addToCartHandler}
                    >
                        <i className='fas fa-plus me-1'></i> Add
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
};

export default ProductCard;

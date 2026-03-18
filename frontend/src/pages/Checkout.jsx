import React from 'react';
import { useForm } from 'react-hook-form';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { saveShippingAddress } from '../redux/slices/cartSlice';

const Checkout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const cart = useSelector((state) => state.cart);
    const auth = useSelector((state) => state.auth);
    const { cartItems, shippingAddress } = cart;
    const { token } = auth;
    
    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: shippingAddress
    });

    const onSubmit = (data) => {
        dispatch(saveShippingAddress(data));
        navigate('/payment');
    };

    if (cartItems.length === 0) {
        navigate('/cart');
    }

    if (!token) {
        navigate('/login?redirect=/checkout');
    }

    return (
        <Row className='justify-content-md-center fade-in'>
            <Col xs={12} md={6}>
                <div className='p-5 card' style={{ marginTop: '2rem' }}>
                    <h1 className='text-center mb-4'>Shipping Details</h1>
                    <Form onSubmit={handleSubmit(onSubmit)}>
                        <Form.Group controlId='name' className='mb-4'>
                            <Form.Label>Full Name</Form.Label>
                            <Form.Control type='text' placeholder='Enter name' {...register('name', { required: true })} />
                            {errors.name && <span className='text-danger small'>This field is required</span>}
                        </Form.Group>

                        <Form.Group controlId='address' className='mb-4'>
                            <Form.Label>Address</Form.Label>
                            <Form.Control type='text' placeholder='Enter address' {...register('address', { required: true })} />
                             {errors.address && <span className='text-danger small'>This field is required</span>}
                        </Form.Group>

                        <Form.Group controlId='city' className='mb-4'>
                            <Form.Label>City</Form.Label>
                            <Form.Control type='text' placeholder='Enter city' {...register('city', { required: true })} />
                             {errors.city && <span className='text-danger small'>This field is required</span>}
                        </Form.Group>

                        <Form.Group controlId='pincode' className='mb-4'>
                            <Form.Label>Pincode</Form.Label>
                            <Form.Control type='text' placeholder='Enter pincode' {...register('pincode', { required: true })} />
                             {errors.pincode && <span className='text-danger small'>This field is required</span>}
                        </Form.Group>

                        <Form.Group controlId='phone' className='mb-4'>
                            <Form.Label>Phone Number</Form.Label>
                            <Form.Control type='text' placeholder='Enter phone number' {...register('phone', { required: true })} />
                             {errors.phone && <span className='text-danger small'>This field is required</span>}
                        </Form.Group>

                        <Button type='submit' variant='primary' className='w-100 py-3 mt-2'>
                            Continue to Payment
                        </Button>
                    </Form>
                </div>
            </Col>
        </Row>
    );
};

export default Checkout;

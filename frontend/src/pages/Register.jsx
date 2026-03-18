import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { setCredentials } from '../redux/slices/authSlice';
import axios from 'axios';

const Register = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { search } = useLocation();

    const { user } = useSelector((state) => state.auth);
    const redirect = search ? search.split('=')[1] : '/';

    useEffect(() => {
        if (user) {
            navigate(redirect);
        }
    }, [navigate, user, redirect]);

    const submitHandler = async (data) => {
        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', data);
            dispatch(setCredentials({ user: { id: res.data._id, name: res.data.name, email: res.data.email, role: res.data.role }, token: res.data.token }));
        } catch (error) {
            console.error('Registration Error', error);
        }
    };

    return (
        <Row className='justify-content-md-center fade-in'>
            <Col xs={12} md={5}>
                <div className='p-5 card' style={{ marginTop: '5rem' }}>
                    <h1 className='text-center mb-4'>Sign Up</h1>
                    <Form onSubmit={handleSubmit(submitHandler)}>
                        <Form.Group controlId='name' className='mb-4'>
                            <Form.Label>Name</Form.Label>
                            <Form.Control 
                                type='text' 
                                placeholder='Enter name' 
                                {...register('name', { required: true })} 
                            />
                            {errors.name && <span className='text-danger small'>Name is required</span>}
                        </Form.Group>

                        <Form.Group controlId='email' className='mb-4'>
                            <Form.Label>Email Address</Form.Label>
                            <Form.Control 
                                type='email' 
                                placeholder='Enter email' 
                                {...register('email', { required: true })} 
                            />
                            {errors.email && <span className='text-danger small'>Email is required</span>}
                        </Form.Group>

                        <Form.Group controlId='password' className='mb-4'>
                            <Form.Label>Password</Form.Label>
                            <Form.Control 
                                type='password' 
                                placeholder='Enter password' 
                                {...register('password', { required: true })} 
                            />
                            {errors.password && <span className='text-danger small'>Password is required</span>}
                        </Form.Group>

                        <Button type='submit' variant='primary' className='w-100 py-3 mt-2'>
                            Register
                        </Button>
                    </Form>

                    <Row className='py-4 text-center'>
                        <Col style={{ color: 'var(--text-light)', opacity: 0.7 }}>
                            Already have an account? <Link to={redirect ? `/login?redirect=${redirect}` : '/login'}>Login</Link>
                        </Col>
                    </Row>
                </div>
            </Col>
        </Row>
    );
};

export default Register;

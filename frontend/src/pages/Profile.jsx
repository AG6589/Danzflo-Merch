import React, { useState, useEffect } from 'react';
import { Form, Button, Row, Col, Container, Card, Image } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import axios from 'axios';
import { setCredentials } from '../redux/slices/authSlice';

const Profile = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [gender, setGender] = useState('');
    const [dob, setDob] = useState('');
    const [image, setImage] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const dispatch = useDispatch();
    const { user, token } = useSelector((state) => state.auth);

    useEffect(() => {
        if (user) {
            setName(user.name || '');
            setEmail(user.email || '');
            setPhone(user.phone || '');
            setGender(user.gender || '');
            setDob(user.dob ? user.dob.substring(0, 10) : '');
            setImage(user.image || '');
        }
    }, [user]);

    const submitHandler = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
            };

            const { data } = await axios.put(
                'http://localhost:5000/api/auth/profile',
                { name, email, phone, gender, dob, image, password },
                config
            );

            dispatch(setCredentials({ ...data }));
            toast.success('Profile updated successfully');
        } catch (err) {
            toast.error(err.response?.data?.message || err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container className="fade-in py-5">
            <Row className="justify-content-center">
                <Col md={8}>
                    <Card className="tracking-card p-4">
                        <Row>
                            <Col md={4} className="text-center mb-4">
                                <Image
                                    src={image || 'https://cdn-icons-png.flaticon.com/512/149/149071.png'}
                                    roundedCircle
                                    fluid
                                    className="mb-3 profile-image-preview"
                                    style={{ width: '150px', height: '150px', objectFit: 'cover', border: '3px solid var(--primary)' }}
                                />
                                <h4>{name}</h4>
                                <p className="text-muted">{user.role.toUpperCase()}</p>
                            </Col>
                            <Col md={8}>
                                <h2 className="mb-4">User Profile</h2>
                                <Form onSubmit={submitHandler}>
                                    <Form.Group className="mb-3" controlId="name">
                                        <Form.Label>Full Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="Enter name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="bg-transparent text-light border-secondary"
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="email">
                                        <Form.Label>Email Address</Form.Label>
                                        <Form.Control
                                            type="email"
                                            placeholder="Enter email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="bg-transparent text-light border-secondary"
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="phone">
                                        <Form.Label>Phone Number</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="Enter phone number"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            className="bg-transparent text-light border-secondary"
                                        />
                                    </Form.Group>

                                    <Row>
                                        <Col md={6}>
                                            <Form.Group className="mb-3" controlId="gender">
                                                <Form.Label>Gender</Form.Label>
                                                <Form.Select
                                                    value={gender}
                                                    onChange={(e) => setGender(e.target.value)}
                                                    className="bg-dark text-light border-secondary"
                                                >
                                                    <option value="">Select Gender</option>
                                                    <option value="Male">Male</option>
                                                    <option value="Female">Female</option>
                                                    <option value="Other">Other</option>
                                                </Form.Select>
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group className="mb-3" controlId="dob">
                                                <Form.Label>Date of Birth</Form.Label>
                                                <Form.Control
                                                    type="date"
                                                    value={dob}
                                                    onChange={(e) => setDob(e.target.value)}
                                                    className="bg-transparent text-light border-secondary"
                                                />
                                            </Form.Group>
                                        </Col>
                                    </Row>

                                    <Form.Group className="mb-3" controlId="image">
                                        <Form.Label>Profile Image URL</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="Enter image URL"
                                            value={image}
                                            onChange={(e) => setImage(e.target.value)}
                                            className="bg-transparent text-light border-secondary"
                                        />
                                    </Form.Group>

                                    <hr className="my-4 border-secondary" />

                                    <Form.Group className="mb-3" controlId="password">
                                        <Form.Label>Change Password</Form.Label>
                                        <Form.Control
                                            type="password"
                                            placeholder="Leave blank to keep current"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="bg-transparent text-light border-secondary"
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3" controlId="confirmPassword">
                                        <Form.Label>Confirm New Password</Form.Label>
                                        <Form.Control
                                            type="password"
                                            placeholder="Confirm new password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            className="bg-transparent text-light border-secondary"
                                        />
                                    </Form.Group>

                                    <div className="d-grid mt-4">
                                        <Button
                                            type="submit"
                                            variant="primary"
                                            disabled={loading}
                                            className="py-2"
                                        >
                                            {loading ? 'Updating...' : 'Update Profile'}
                                        </Button>
                                    </div>
                                </Form>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Profile;

import React from 'react';
import { Navbar, Nav, Container, Badge, NavDropdown, Image } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { useNavigate } from 'react-router-dom';
import SearchBox from './SearchBox';

const Header = () => {
    const { cartItems } = useSelector((state) => state.cart);
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <header>
            <Navbar bg='dark' variant='dark' expand='lg' collapseOnSelect>
                <Container>
                    <LinkContainer to='/'>
                        <Navbar.Brand>Danzflo Merch</Navbar.Brand>
                    </LinkContainer>
                    <Navbar.Toggle aria-controls='basic-navbar-nav' />
                    <Navbar.Collapse id='basic-navbar-nav'>
                        <SearchBox />
                        <Nav className='ms-auto align-items-center'>
                            <LinkContainer to='/cart'>
                                <Nav.Link className='position-relative me-2'>
                                    <i className='fas fa-shopping-cart fa-lg'></i>
                                    {cartItems.length > 0 && (
                                        <Badge pill bg='primary' className='position-absolute top-0 start-100 translate-middle' style={{ fontSize: '0.6rem' }}>
                                            {cartItems.reduce((a, c) => a + c.quantity, 0)}
                                        </Badge>
                                    )}
                                </Nav.Link>
                            </LinkContainer>
                            {user ? (
                                <NavDropdown 
                                    title={
                                        <span className='d-flex align-items-center'>
                                            <Image 
                                                src={user.image || 'https://cdn-icons-png.flaticon.com/512/149/149071.png'} 
                                                roundedCircle 
                                                style={{ width: '30px', height: '30px', objectFit: 'cover', border: '1px solid var(--primary)' }}
                                                className='me-2'
                                            />
                                            <span className='d-none d-md-inline text-light'>{user.name}</span>
                                        </span>
                                    } 
                                    id='username' 
                                    align="end"
                                    className='custom-dropdown'
                                >
                                    <LinkContainer to='/profile'>
                                        <NavDropdown.Item>
                                            <i className='fas fa-user me-2'></i> Profile
                                        </NavDropdown.Item>
                                    </LinkContainer>
                                    <LinkContainer to='/orders'>
                                        <NavDropdown.Item>
                                            <i className='fas fa-box me-2'></i> My Orders
                                        </NavDropdown.Item>
                                    </LinkContainer>
                                    {user.role === 'admin' && (
                                        <LinkContainer to='/admin'>
                                            <NavDropdown.Item>
                                                <i className='fas fa-user-shield me-2'></i> Admin Panel
                                            </NavDropdown.Item>
                                        </LinkContainer>
                                    )}
                                    <NavDropdown.Divider className='bg-secondary' />
                                    <NavDropdown.Item onClick={logoutHandler}>
                                        <i className='fas fa-sign-out-alt me-2 text-danger'></i> Logout
                                    </NavDropdown.Item>
                                </NavDropdown>
                            ) : (
                                <LinkContainer to='/login'>
                                    <Nav.Link>
                                        <i className='fas fa-user-circle fa-lg me-1'></i> Sign In
                                    </Nav.Link>
                                </LinkContainer>
                            )}
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </header>
    );
};

export default Header;

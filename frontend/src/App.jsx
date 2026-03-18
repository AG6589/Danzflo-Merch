import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import Payment from './pages/Payment';
import Success from './pages/Success';
import Orders from './pages/Orders';
import OrderDetails from './pages/OrderDetails';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import ProtectedRoute from './components/ProtectedRoute';

const App = () => {
  return (
    <Router>
      <Header />
      <main className='py-3'>
        <div className='container'>
          <Routes>
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            
            <Route path='/' element={<Home />} />
            <Route path='/product/:id' element={<ProductDetails />} />
            
            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path='/cart' element={<Cart />} />
              <Route path='/checkout' element={<Checkout />} />
              <Route path='/payment' element={<Payment />} />
              <Route path='/success' element={<Success />} />
              <Route path='/orders' element={<Orders />} />
              <Route path='/order/:id' element={<OrderDetails />} />
              <Route path='/profile' element={<Profile />} />
              <Route path='/admin' element={<AdminDashboard />} />
            </Route>
          </Routes>
        </div>
      </main>
      <ToastContainer />
      <Footer />
    </Router>
  );
};

export default App;

import logo from './logo.svg';
import './App.css';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const [products, setProducts] = useState([]);
  const [pname, setPname] = useState('');
  const [pprice, setPprice] = useState('');

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      fetchMe();
    } else {
      localStorage.removeItem('token');
    }
    fetchProducts();
  }, [token]);

  const axiosAuth = () => axios.create({
    baseURL: API,
    headers: { Authorization: `Bearer ${token}` }
  });

  async function signup() {
    try {
      const res = await axios.post(`${API}/auth/signup`, { name, email, password });
      setToken(res.data.token);
      alert('Signed up');
    } catch (err) {
      alert(err.response?.data?.message || 'Signup error');
    }
  }

  async function login() {
    try {
      const res = await axios.post(`${API}/auth/login`, { email, password });
      setToken(res.data.token);
      alert('Logged in');
    } catch (err) {
      alert(err.response?.data?.message || 'Login error');
    }
  }

  async function fetchMe() {
    try {
      const res = await axiosAuth().get('/users/me');
      setUser(res.data);
    } catch (err) {
      console.error('fetchMe', err);
    }
  }

  async function fetchProducts() {
    try {
      const res = await axios.get(`${API}/products`);
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  async function createProduct() {
    try {
      await axiosAuth().post('/products', { name: pname, price: Number(pprice) });
      setPname(''); setPprice('');
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || 'Create failed');
    }
  }

  async function deleteProduct(id) {
    try {
      await axiosAuth().delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      alert('Delete failed');
    }
  }

  return (<div className="App">
  <h1>NACTET MERN</h1>

  <section>
    <h3>Authentication</h3>
    <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
    <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
    <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
    
    <button className="signup-btn" onClick={signup}>Signup</button>
    <button className="login-btn" onClick={login}>Login</button>
    <button className="logout-btn" onClick={() => { setToken(''); setUser(null); }}>Logout</button>
    
    <div className="user-info">Current user: {user ? user.name + ' (' + user.email + ')' : 'Not logged in'}</div>
  </section>

  
</div>
  );
  
  
}

export default App;

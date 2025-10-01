
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container, CssBaseline } from '@mui/material';
import UserList from './pages/UserList';
import UserDetails from './pages/UserDetails';
import AddUser from './pages/AddUser';

function App() {
  return (
    <Router>
      <CssBaseline />
  <Container disableGutters sx={{ width: '100vw', minHeight: '100vh', background: 'linear-gradient(135deg, #f1f5f9 0%, #e0e7ef 100%)', py: 0, px: 0, maxWidth: '100vw!important' }}>
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/user/:id" element={<UserDetails />} />
          <Route path="/add" element={<AddUser />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;

import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Container, Button } from '@mui/material';
import ShortenerPage from './pages/ShortenerPage';
import AnalyticsPage from './pages/AnalyticsPage';

export default function App() {
  return (<>
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>URL Shortener</Typography>
        <Button color="inherit" component={Link} to="/">Shorten</Button>
        <Button color="inherit" component={Link} to="/analytics">Analytics</Button>
      </Toolbar>
    </AppBar>
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Routes>
        <Route path="/" element={<ShortenerPage/>}/>
        <Route path="/analytics" element={<AnalyticsPage/>}/>
      </Routes>
    </Container>
  </>);
}

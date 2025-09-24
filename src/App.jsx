import { Routes, Route, Navigate } from 'react-router-dom';
import './App.scss'
import Login from './Login';
import Home from './Home'; 

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/auth/login" replace />} />
      <Route path="/auth/login" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="*" element={<Navigate to="/auth/login" replace />} />
    </Routes>
  );
}



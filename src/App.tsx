
import { BrowserRouter,Routes,Route, Navigate } from 'react-router-dom';
import './App.css';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/DashboardLayout';
import Parametre from './components/dashboard/Parametre';
import Projets from './components/dashboard/Projets';
import WelcomeHome from './components/dashboard/WelcomeHome';

export default function App() {
  return (
    <BrowserRouter>
     <Routes>
        <Route path="/" element = {<Navigate to="/login" />} />
        <Route path="/login" element = {<Login />} />
        <Route path="/register" element = {<Register />} />

        <Route path="/dashboard" element = {
          <ProtectedRoute>
            <Dashboard/>
          </ProtectedRoute>
          } 
        >
          <Route index element={<WelcomeHome />} />
          <Route path="projet" element = {<Projets />} />
          <Route path="parametre" element = {<Parametre />} />
        </Route>

     </Routes>
    </BrowserRouter>
  )
}



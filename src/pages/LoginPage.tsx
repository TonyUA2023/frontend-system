// src/pages/LoginPage.tsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// URL base de tu API de backend
const API_URL = 'http://localhost:3000/api/auth/login'; 

const LoginPage: React.FC = () => {
    const [correo, setCorreo] = useState('');
    const [contrasena, setContrasena] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            const response = await axios.post(API_URL, {
                correo_electronico: correo,
                contrasena: contrasena,
            });

            // 1. Almacenar el token JWT en el Local Storage
            const { token, user } = response.data;
            localStorage.setItem('userToken', token);
            localStorage.setItem('userRole', user.rol);
            
            // 2. Redirigir al dashboard principal
            navigate('/'); 

        } catch (err) {
            // Manejo de errores de credenciales inválidas (401) o servidor
            if (axios.isAxiosError(err) && err.response) {
                setError(err.response.data.message || 'Error al iniciar sesión.');
            } else {
                setError('Error de conexión con el servidor.');
            }
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc' }}>
            <h2>Iniciar Sesión</h2>
            <form onSubmit={handleLogin}>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                
                <div style={{ marginBottom: '15px' }}>
                    <label>Correo Electrónico:</label>
                    <input
                        type="email"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                        required
                        style={{ width: '100%', padding: '8px' }}
                    />
                </div>
                
                <div style={{ marginBottom: '15px' }}>
                    <label>Contraseña:</label>
                    <input
                        type="password"
                        value={contrasena}
                        onChange={(e) => setContrasena(e.target.value)}
                        required
                        style={{ width: '100%', padding: '8px' }}
                    />
                </div>
                
                <button type="submit" style={{ padding: '10px 15px', width: '100%' }}>
                    Entrar
                </button>
            </form>
        </div>
    );
};

export default LoginPage;
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [credenciales, setCredenciales] = useState({
    matricula: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setCredenciales({ ...credenciales, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // Llamada al endpoint de tu API en .NET
      const response = await fetch('http://localhost:5051/api/Auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credenciales),
      });

      if (response.ok) {
        const data = await response.json();
        // Guardamos el token y los datos del estudiante en el navegador
        localStorage.setItem('token', data.token);
        localStorage.setItem('estudianteMatricula', data.matricula);
        localStorage.setItem('estudianteNombre', data.nombre);
        localStorage.setItem('rol', data.rol); // Guardamos el rol
        
        onLogin(true);
        navigate('/'); // Redirigir al dashboard
      } else {
        setError('Matrícula o contraseña incorrecta.');
      }
    } catch (err) {
      console.error(err);
      setError('Error al conectar con el servidor.');
    }
  };

  return (
    <div className="login-container" style={{ maxWidth: '400px', margin: '4rem auto', padding: '2rem', background: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
      <h3 style={{ textAlign: 'center', color: '#005f40' }}>Iniciar Sesión</h3>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>Plataforma de Cupos UNPHU</p>
      
      {error && <div style={{ color: '#721c24', backgroundColor: '#f8d7da', padding: '10px', borderRadius: '4px', marginBottom: '1rem' }}>{error}</div>}

      <form onSubmit={handleSubmit} className="cupo-form">

        <div className="form-group">
          <label>Matrícula / ID de Usuario</label>
          <input 
            type="text" 
            name="matricula" 
            placeholder="Ej: 22-0355 o admin-01" 
            value={credenciales.matricula} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label>Contraseña</label>
          <input 
            type="password" 
            name="password" 
            value={credenciales.password} 
            onChange={handleChange} 
            required 
          />
        </div>

        <button type="submit" className="btn-submit" style={{ width: '100%', marginTop: '1rem' }}>Ingresar</button>
      </form>
    </div>
  );
};

export default Login;
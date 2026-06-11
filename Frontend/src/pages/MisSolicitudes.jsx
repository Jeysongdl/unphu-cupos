import { useState, useEffect } from 'react';

const MisSolicitudes = () => {
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerSolicitudes = async () => {
      const token = localStorage.getItem('token');
      const matricula = localStorage.getItem('estudianteMatricula');

      try {
        const response = await fetch(`http://localhost:5051/api/Solicitudes/${matricula}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`, // Enviamos el token de seguridad
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          const data = await response.json();
          setSolicitudes(data);
        } else {
          console.error('Error al obtener las solicitudes');
        }
      } catch (error) {
        console.error('Error de conexión:', error);
      } finally {
        setCargando(false);
      }
    };

    obtenerSolicitudes();
  }, []);

  const getStatusClass = (estado) => {
    switch(estado) {
      case 'Aprobado': return 'status-aprobado';
      case 'Pendiente': return 'status-pendiente';
      case 'Rechazado': return 'status-rechazado';
      default: return '';
    }
  };

  // Función para formatear la fecha que devuelve .NET
  const formatearFecha = (fechaISO) => {
    const fecha = new Date(fechaISO);
    return fecha.toLocaleDateString('es-DO');
  };

  return (
    <div className="card-container">
      <h3>Mis Solicitudes Activas</h3>
      
      {cargando ? (
        <p>Cargando solicitudes...</p>
      ) : solicitudes.length === 0 ? (
        <p>No tienes solicitudes de cupo activas en este cuatrimestre.</p>
      ) : (
        <div className="table-responsive">
          <table className="solicitudes-table">
            <thead>
              <tr>
                <th>No. Solicitud</th>
                <th>Asignatura (Código)</th>
                <th>Sección</th>
                <th>Fecha de Envío</th>
                <th>Estatus</th>
              </tr>
            </thead>
            <tbody>
              {solicitudes.map((sol) => (
                <tr key={sol.id}>
                  <td><strong>REQ-{sol.id.toString().padStart(3, '0')}</strong></td>
                  <td>{sol.codigoAsignatura}</td>
                  <td>{sol.seccionLlenada}</td>
                  <td>{formatearFecha(sol.fechaSolicitud)}</td>
                  <td>
                    <span className={`badge ${getStatusClass(sol.estado)}`}>
                      {sol.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MisSolicitudes;
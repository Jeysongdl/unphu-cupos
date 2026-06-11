import React, { useState, useEffect } from 'react';

const DashboardAdmin = () => {
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);

  const cargarSolicitudes = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://localhost:5051/api/Solicitudes/todas', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setSolicitudes(data);
      }
    } catch (error) {
      console.error('Error al cargar solicitudes:', error);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarSolicitudes();
  }, []);

  const cambiarEstado = async (id, nuevoEstado) => {
    const token = localStorage.getItem('token');
    if (!window.confirm(`¿Estás seguro de marcar la solicitud REQ-${id.toString().padStart(3, '0')} como ${nuevoEstado}?`)) return;

    try {
      const response = await fetch(`http://localhost:5051/api/Solicitudes/${id}/estado`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ estado: nuevoEstado })
      });

      if (response.ok) cargarSolicitudes();
      else alert('Hubo un error al actualizar el estado.');
    } catch (error) {
      console.error('Error:', error);
    }
  };

  //Eliminar Solicitud
  const eliminarSolicitud = async (id) => {
    const token = localStorage.getItem('token');
    if (!window.confirm(`⚠️ ADVERTENCIA: ¿Estás seguro de que deseas ELIMINAR permanentemente la solicitud REQ-${id.toString().padStart(3, '0')}? Esta acción no se puede deshacer.`)) return;

    try {
      const response = await fetch(`http://localhost:5051/api/Solicitudes/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) cargarSolicitudes();
      else alert('Hubo un error al eliminar la solicitud.');
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const formatearFecha = (fechaISO) => new Date(fechaISO).toLocaleDateString('es-DO');

  // Helper para mostrar el motivo de forma legible
  const formatearMotivo = (motivo) => {
    if (!motivo) return 'N/A';
    return motivo.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const getStatusClass = (estado) => {
    switch(estado) {
      case 'Aprobado': return 'status-aprobado';
      case 'Pendiente': return 'status-pendiente';
      case 'Rechazado': return 'status-rechazado';
      default: return '';
    }
  };

  return (
    <div className="card-container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <h3 style={{ borderBottom: '2px solid #005f40', paddingBottom: '10px' }}>
        Panel de Administración - Escuela de Informática
      </h3>
      
      {cargando ? (
        <p>Cargando panel...</p>
      ) : solicitudes.length === 0 ? (
        <p>No hay solicitudes registradas en el sistema.</p>
      ) : (
        <div className="table-responsive">
          <table className="solicitudes-table">
            <thead>
              <tr>
                <th>No.</th>
                <th>Matrícula</th>
                <th>Asignatura</th>
                <th>Sec.</th>
                <th>Motivo</th>
                <th>Comentarios</th>
                <th>Fecha</th>
                <th>Estatus</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {solicitudes.map((sol) => (
                <tr key={sol.id}>
                  <td><strong>REQ-{sol.id.toString().padStart(3, '0')}</strong></td>
                  <td>{sol.matriculaEstudiante}</td>
                  <td>{sol.codigoAsignatura}</td>
                  <td>{sol.seccionLlenada}</td>
                  {/* Nuevas columnas visibles solo para Admin */}
                  <td style={{ fontSize: '0.85rem' }}>{formatearMotivo(sol.motivo)}</td>
                  <td style={{ fontSize: '0.85rem', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={sol.comentarios}>
                    {sol.comentarios || <span style={{ color: '#999' }}>Sin comentarios</span>}
                  </td>
                  <td>{formatearFecha(sol.fechaSolicitud)}</td>
                  <td>
                    <span className={`badge ${getStatusClass(sol.estado)}`}>{sol.estado}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '5px' }}>
                      {sol.estado === 'Pendiente' && (
                        <>
                          <button onClick={() => cambiarEstado(sol.id, 'Aprobado')} style={{ background: '#28a745', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }} title="Aprobar">✓</button>
                          <button onClick={() => cambiarEstado(sol.id, 'Rechazado')} style={{ background: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }} title="Rechazar">✗</button>
                        </>
                      )}
                      {/* Botón de eliminar siempre visible */}
                      <button onClick={() => eliminarSolicitud(sol.id)} style={{ background: '#343a40', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }} title="Eliminar Registro">🗑️</button>
                    </div>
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

export default DashboardAdmin;
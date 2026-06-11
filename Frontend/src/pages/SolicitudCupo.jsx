import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SolicitudCupo = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState(() => {
    const matriculaGuardada = localStorage.getItem('estudianteMatricula') || '';
    return {
      matriculaEstudiante: matriculaGuardada,
      codigoAsignatura: '',
      seccionLlenada: '',
      motivo: '',
      comentarios: ''
    };
  });

  const asignaturasDisponibles = [
    { codigo: 'INF-241', nombre: 'Algoritmos y Estructuras de Datos' },
    { codigo: 'INF-274', nombre: 'Programación Web I' },
    { codigo: 'INF-371', nombre: 'Sistemas de Bases De Datos II' },
    { codigo: 'INF-380', nombre: 'Administración de Proyectos' }
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    try {
      const response = await fetch('http://localhost:5051/api/Solicitudes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // Autorización requerida
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert('Solicitud enviada exitosamente a la Escuela de Informática.');
        navigate('/'); 
      } else {
        alert('Hubo un error al procesar tu solicitud. Intenta nuevamente.');
      }
    } catch (error) {
      console.error('Error al enviar:', error);
      alert('Error de conexión con el servidor.');
    }
  };

  return (
    <div className="card-container">
      <h3>Nueva Solicitud de Cupo</h3>
      <p className="subtitle">Completa los datos para solicitar apertura de cupo en una sección cerrada.</p>
      
      <form onSubmit={handleSubmit} className="cupo-form">
        <div className="form-group">
          <label>Matrícula</label>
          <input 
            type="text" 
            name="matriculaEstudiante" 
            value={formData.matriculaEstudiante} 
            readOnly 
            className="readonly-input" 
          />
        </div>

        <div className="form-group">
          <label>Asignatura Requerida</label>
          <select name="codigoAsignatura" value={formData.codigoAsignatura} onChange={handleChange} required>
            <option value="">-- Seleccione una asignatura --</option>
            {asignaturasDisponibles.map((asig) => (
              <option key={asig.codigo} value={asig.codigo}>
                {asig.codigo} - {asig.nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <div className="form-group half">
            <label>Sección Llenada (Ej. 01, 02)</label>
            <input type="text" name="seccionLlenada" placeholder="01" value={formData.seccionLlenada} onChange={handleChange} required />
          </div>

          <div className="form-group half">
            <label>Motivo Principal</label>
            <select name="motivo" value={formData.motivo} onChange={handleChange} required>
              <option value="">-- Seleccione un motivo --</option>
              <option value="unica_seccion">Única sección disponible y llenada rápidamente</option>
              <option value="indice_bajo">Hora de selección tardía por índice acumulado</option>
              <option value="inscripcion_tardia">Inscripción de cuatrimestre tardía</option>
              <option value="choque_horario">Única sección que no choca con otra materia</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Comentarios Adicionales (Opcional)</label>
          <textarea 
            name="comentarios" 
            rows="3" 
            placeholder="Si aplica, explica brevemente tu situación..."
            value={formData.comentarios} 
            onChange={handleChange} 
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-submit">Enviar Solicitud</button>
        </div>
      </form>
    </div>
  );
};

export default SolicitudCupo;
# UNPHU Cupos - Sistema de Solicitud de Asignaturas 🎓

Una plataforma web full-stack diseñada para automatizar y gestionar el proceso de solicitud de cupos para asignaturas sin vacantes en la Escuela de Informática de la UNPHU. El sistema reemplaza los formularios manuales por un flujo digital seguro con roles diferenciados para estudiantes y administradores.

## 🚀 Tecnologías Utilizadas

**Frontend:**
* React.js (Inicializado con Vite)
* React Router DOM (Navegación protegida)
* HTML5, CSS3 puro (Diseño responsivo y moderno)

**Backend:**
* ASP.NET Core Web API (C#)
* Entity Framework Core (ORM)
* SQLite (Base de datos ligera y basada en archivos)
* JWT (JSON Web Tokens para autenticación)
* BCrypt.Net (Encriptación de contraseñas)
* Swagger (Documentación y pruebas de la API)

---

## ✨ Funcionalidades Principales

### 💻 Frontend (Interfaz de Usuario)
* **Autenticación Basada en Roles:** Redirección automática y menús dinámicos dependiendo de si el usuario es `Estudiante` o `Admin`.
* **Dashboard de Estudiante:** Visualización en tiempo real del historial de solicitudes propias con su estatus (Aprobado, Rechazado, Pendiente).
* **Formulario de Solicitud:** Selección de asignaturas, motivos y secciones con auto-completado de matrícula bloqueada por seguridad.
* **Panel Administrativo:** Tabla gerencial con visión global de todas las solicitudes del sistema.
* **Gestión de Estatus:** Botones interactivos para Aprobar, Rechazar o Eliminar solicitudes permanentemente.

### ⚙️ Backend (API y Lógica de Negocio)
* **Arquitectura RESTful:** Endpoints estructurados para la gestión de usuarios y solicitudes.
* **Seguridad Zero-Trust:** Rutas protegidas mediante validación de tokens JWT.
* **Autorización por Roles:** Bloqueo de endpoints administrativos (`[Authorize(Roles = "Admin")]`) para evitar accesos no autorizados.
* **Persistencia Autónoma:** Base de datos SQLite que se auto-genera al correr el proyecto por primera vez sin necesidad de servidores externos (No requiere XAMPP/MySQL).
* **Protección de Credenciales:** Hasheo de contraseñas de punta a punta antes de guardar en la base de datos.

---

## 🛠️ Herramientas Necesarias (Requisitos Previos)

Para ejecutar este proyecto en tu entorno local, necesitas tener instalado:
1. **[Node.js](https://nodejs.org/)** (Recomendado versión LTS) - Para ejecutar el Frontend.
2. **[.NET SDK](https://dotnet.microsoft.com/download)** (Versión 8.0 o superior) - Para ejecutar el Backend.
3. **[Git](https://git-scm.com/)** - Para la clonación y control de versiones.
4. Un editor de código como **Visual Studio Code**.

---

## 🏃‍♂️ Instalación y Ejecución Local

Clona este repositorio en tu máquina local:
```bash
git clone [https://github.com/TU_USUARIO/unphu-cupos.git](https://github.com/TU_USUARIO/unphu-cupos.git)
cd unphu-cupos

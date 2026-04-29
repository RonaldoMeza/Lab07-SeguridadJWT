# Sistema de Autenticación y Autorización con JWT en Node.js y Express

Este proyecto es una implementación completa de una API REST enfocada en la seguridad, autenticación y control de acceso basado en roles (RBAC) utilizando **Node.js**, **Express**, **Sequelize** y **JSON Web Tokens (JWT)**.

El objetivo principal de este sistema es demostrar cómo asegurar aplicaciones web modernas gestionando adecuadamente las sesiones de los usuarios, protegiendo rutas sensibles y mitigando vulnerabilidades comunes a través de buenas prácticas y herramientas como Helmet.

## 🚀 Características Principales

*   **Registro y Login de Usuarios:** Creación de cuentas con contraseñas encriptadas usando `bcryptjs`.
*   **Autenticación con JWT:** Generación y validación de Access Tokens para proteger rutas de la API.
*   **Sistema de Refresh Tokens:** Renovación segura de Access Tokens expirados mediante un Refresh Token almacenado en la base de datos, mejorando la experiencia del usuario sin sacrificar la seguridad.
*   **Control de Acceso Basado en Roles (RBAC):** Restricción de endpoints específicos según el rol del usuario (`user`, `moderator`, `admin`).
*   **Logout Seguro:** Invalidación real de sesiones mediante la eliminación de los Refresh Tokens en la base de datos.
*   **Manejo Global de Errores:** Middleware centralizado para interceptar, procesar y estandarizar todas las respuestas de error del servidor.
*   **Seguridad HTTP con Helmet:** Protección automática contra ataques comunes (XSS, Clickjacking, MIME sniffing, etc.) mediante la configuración de cabeceras HTTP seguras.

## 🛠️ Tecnologías Utilizadas

*   **Node.js & Express:** Entorno de ejecución y framework para construir la API REST.
*   **Sequelize & MySQL:** ORM y base de datos relacional para gestionar usuarios, roles y tokens.
*   **JSON Web Token (JWT):** Para la generación de Access Tokens de corta duración.
*   **Bcrypt.js:** Para el hasheo y verificación segura de contraseñas.
*   **Helmet:** Para la protección de cabeceras HTTP.
*   **UUID:** Para la generación de identificadores únicos para los Refresh Tokens.

## 📂 Estructura del Proyecto

```text
├── app/
│   ├── config/          # Configuración de la base de datos y variables de entorno
│   ├── controllers/     # Lógica de negocio (auth y usuarios)
│   ├── middleware/      # Middlewares (verificación JWT, roles, validación de registro, manejo de errores)
│   ├── models/          # Modelos de Sequelize (User, Role, RefreshToken)
│   ├── routes/          # Definición de rutas (auth y test)
│   └── server.js        # Punto de entrada principal de la aplicación
├── .env                 # Variables de entorno (puerto, BD, secretos JWT)
├── package.json         # Dependencias y scripts del proyecto
└── README.md            # Documentación del proyecto
```

## ⚙️ Instalación y Configuración

### 1. Clonar el repositorio
```bash
git clone https://github.com/RonaldoMeza/Lab07-SeguridadJWT.git
cd Lab07-SeguridadJWT
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crea un archivo `.env` en la raíz del proyecto y configura las siguientes variables (ajusta los valores de tu base de datos local):

```env
NODE_ENV=development
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=jwt_db

JWT_SECRET=tu_secreto_super_seguro_para_jwt
JWT_EXPIRATION=60           # Tiempo de vida del Access Token en segundos (ej. 1 minuto)
JWT_REFRESH_EXPIRATION=86400  # Tiempo de vida del Refresh Token en segundos (ej. 24 horas)
```

### 4. Preparar la Base de Datos
Asegúrate de tener un servidor MySQL corriendo y crea una base de datos vacía con el nombre que configuraste en `DB_NAME` (por defecto `jwt_db`).

### 5. Iniciar el Servidor
```bash
npm run dev
```
Al iniciar por primera vez, Sequelize sincronizará los modelos y creará automáticamente las tablas (`users`, `roles`, `user_roles`, `refreshTokens`) e insertará los roles por defecto (`user`, `moderator`, `admin`).

## 🧪 Endpoints de la API

### Autenticación (`/api/auth`)
*   `POST /signup` - Registrar un nuevo usuario (opcionalmente puedes enviar un arreglo de roles).
*   `POST /signin` - Iniciar sesión (Devuelve el `accessToken` y `refreshToken`).
*   `POST /refresh` - Renovar el Access Token enviando el Refresh Token.
*   `POST /logout` - Cerrar sesión e invalidar el Refresh Token en la BD enviando el `userId`.

### Rutas de Prueba (`/api/test`)
*   `GET /all` - Acceso público.
*   `GET /user` - Requiere un `accessToken` válido.
*   `GET /mod` - Requiere un `accessToken` válido y el rol `moderator`.
*   `GET /admin` - Requiere un `accessToken` válido y el rol `admin`.

## 🛡️ Aspectos de Seguridad Implementados

1.  **Tokens Efímeros:** El Access Token tiene un tiempo de vida muy corto para minimizar el impacto en caso de robo.
2.  **Persistencia y Revocación:** El Refresh Token se guarda en BD, permitiendo invalidarlo remotamente (Logout) para cortar el acceso al sistema.
3.  **Sanitización y Validación:** Uso de middlewares para validar la duplicidad de correos y usuarios antes de llegar a la base de datos.
4.  **Protección de Cabeceras:** Uso de Helmet para ocultar tecnologías del stack y prevenir inyecciones de código a nivel de navegador.
5.  **Manejo de Errores Oculto:** El middleware global de errores captura excepciones y evita que se filtren *stack traces* sensibles al cliente en entornos de producción.

---
*Desarrollado como parte de un laboratorio de seguridad en aplicaciones web (DAWA).*
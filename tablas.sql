-- Tabla de libros para el Colegio Nuestra Señora de Coromoto
CREATE TABLE libros (
    id_libro INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    autor TEXT NOT NULL,
    isbn TEXT UNIQUE,
    editorial TEXT,
    anio_publicacion INTEGER,
    estado TEXT DEFAULT 'Disponible'
);

-- Tabla de usuarios
CREATE TABLE usuarios (
    id_usuario INTEGER PRIMARY KEY, -- Aquí va la cédula o carnet
    nombre TEXT NOT NULL,
    correo TEXT NOT NULL,
    telefono TEXT,
    rol TEXT DEFAULT 'Estudiante'
);

-- Tabla para el Login (Seguridad)
CREATE TABLE login_usuarios (
    id_login INTEGER PRIMARY KEY AUTOINCREMENT,
    id_usuario INTEGER,
    clave_encriptada TEXT NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
);

-- Tabla de préstamos
CREATE TABLE prestamos (
    id_prestamo INTEGER PRIMARY KEY AUTOINCREMENT,
    id_usuario INTEGER,
    id_libro INTEGER,
    fecha_salida TEXT NOT NULL,
    fecha_limite TEXT NOT NULL,
    fecha_devolucion TEXT,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario),
    FOREIGN KEY (id_libro) REFERENCES libros(id_libro)
);
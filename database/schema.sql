-- ============================================
-- CineApp - Esquema de Base de Datos
-- Sistema Web de Cartelera de Cine
-- ============================================

-- Tabla: Cines
CREATE TABLE cines (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(200) NOT NULL,
    telefono VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: Salas
CREATE TABLE salas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    numero INT NOT NULL,
    capacidad INT NOT NULL,
    cine_id INT NOT NULL REFERENCES cines(id) ON DELETE CASCADE,
    formato VARCHAR(20) DEFAULT '2D', -- 2D, 3D, IMAX
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(cine_id, numero)
);

-- Tabla: Géneros
CREATE TABLE generos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE
);

-- Tabla: Películas
CREATE TABLE peliculas (
    id SERIAL PRIMARY KEY,
    titulo_distribucion VARCHAR(200) NOT NULL,
    titulo_original VARCHAR(200),
    idioma_original VARCHAR(50),
    subtitulos_espanol BOOLEAN DEFAULT FALSE,
    paises_origen VARCHAR(200),
    anio_produccion INT,
    url_sitio_web VARCHAR(500),
    duracion_minutos INT NOT NULL,
    clasificacion VARCHAR(30) NOT NULL CHECK (clasificacion IN ('Apta todo público', '+9 años', '+15 años', '+18 años')),
    fecha_estreno DATE,
    resumen TEXT,
    poster_url VARCHAR(500),
    estado VARCHAR(20) DEFAULT 'en_cartelera', -- en_cartelera, proximamente, preestreno, reestreno
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla intermedia: Películas - Géneros (N:M)
CREATE TABLE pelicula_genero (
    pelicula_id INT NOT NULL REFERENCES peliculas(id) ON DELETE CASCADE,
    genero_id INT NOT NULL REFERENCES generos(id) ON DELETE CASCADE,
    PRIMARY KEY (pelicula_id, genero_id)
);

-- Tabla: Personas (actores y directores)
CREATE TABLE personas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    cantidad_peliculas_dirigidas INT DEFAULT 0,
    cantidad_peliculas_actuadas INT DEFAULT 0,
    foto_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: Elenco (relación película-persona como actor)
CREATE TABLE elenco (
    id SERIAL PRIMARY KEY,
    pelicula_id INT NOT NULL REFERENCES peliculas(id) ON DELETE CASCADE,
    persona_id INT NOT NULL REFERENCES personas(id) ON DELETE CASCADE,
    personaje VARCHAR(100) NOT NULL,
    orden INT DEFAULT 0,
    UNIQUE(pelicula_id, persona_id, personaje)
);

-- Tabla: Directores (relación película-persona como director)
CREATE TABLE directores (
    id SERIAL PRIMARY KEY,
    pelicula_id INT NOT NULL REFERENCES peliculas(id) ON DELETE CASCADE,
    persona_id INT NOT NULL REFERENCES personas(id) ON DELETE CASCADE,
    UNIQUE(pelicula_id, persona_id)
);

-- Tabla: Funciones
CREATE TABLE funciones (
    id SERIAL PRIMARY KEY,
    dia_semana VARCHAR(15) NOT NULL,
    hora_inicio TIME NOT NULL,
    sala_id INT NOT NULL REFERENCES salas(id) ON DELETE CASCADE,
    pelicula_id INT NOT NULL REFERENCES peliculas(id) ON DELETE CASCADE,
    fecha DATE,
    activa BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: Promociones
CREATE TABLE promociones (
    id SERIAL PRIMARY KEY,
    descripcion TEXT NOT NULL,
    descuento DECIMAL(5,2) NOT NULL CHECK (descuento >= 0 AND descuento <= 100),
    funcion_id INT REFERENCES funciones(id) ON DELETE CASCADE,
    cine_id INT REFERENCES cines(id) ON DELETE CASCADE,
    condiciones TEXT,
    fecha_inicio DATE,
    fecha_fin DATE,
    activa BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: Opiniones
CREATE TABLE opiniones (
    id SERIAL PRIMARY KEY,
    pelicula_id INT NOT NULL REFERENCES peliculas(id) ON DELETE CASCADE,
    nombre_critico VARCHAR(100) NOT NULL,
    edad INT,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    calificacion VARCHAR(20) NOT NULL CHECK (calificacion IN ('Obra Maestra', 'Muy Buena', 'Buena', 'Regular', 'Mala')),
    comentario TEXT NOT NULL,
    numero_opinion INT NOT NULL,
    UNIQUE(pelicula_id, numero_opinion)
);

-- ============================================
-- Índices para consultas frecuentes
-- ============================================
CREATE INDEX idx_funciones_fecha ON funciones(fecha);
CREATE INDEX idx_funciones_pelicula ON funciones(pelicula_id);
CREATE INDEX idx_peliculas_titulo ON peliculas(titulo_distribucion);
CREATE INDEX idx_peliculas_clasificacion ON peliculas(clasificacion);
CREATE INDEX idx_peliculas_estado ON peliculas(estado);
CREATE INDEX idx_opiniones_pelicula ON opiniones(pelicula_id);
CREATE INDEX idx_opiniones_calificacion ON opiniones(calificacion);
CREATE INDEX idx_promociones_activa ON promociones(activa);

-- ============================================
-- Datos de prueba
-- ============================================

-- Géneros
INSERT INTO generos (nombre) VALUES 
('Acción'), ('Comedia'), ('Drama'), ('Terror'), ('Ciencia Ficción'),
('Animación'), ('Romance'), ('Aventura'), ('Suspenso'), ('Documental');

-- Cines
INSERT INTO cines (nombre, direccion, telefono) VALUES
('CinePlaza Central', 'Av. Principal 123, cerca de la Plaza de Armas', '+56 2 2345 6789'),
('CineMax Norte', 'Calle Norte 456, Mall del Norte', '+56 2 9876 5432');

-- Salas
INSERT INTO salas (nombre, numero, capacidad, cine_id, formato) VALUES
('Sala Premium', 1, 120, 1, '2D'),
('Sala IMAX', 2, 200, 1, 'IMAX'),
('Sala 3D', 3, 150, 1, '3D'),
('Sala 1', 1, 100, 2, '2D'),
('Sala 2', 2, 100, 2, '2D');

-- Películas
INSERT INTO peliculas (titulo_distribucion, titulo_original, idioma_original, subtitulos_espanol, paises_origen, anio_produccion, duracion_minutos, clasificacion, fecha_estreno, resumen, estado) VALUES
('Aventura Cósmica', 'Cosmic Adventure', 'Inglés', TRUE, 'Estados Unidos', 2026, 142, 'Apta todo público', '2026-03-15', 'Un grupo de astronautas descubre un portal dimensional que los lleva a un universo paralelo donde deben enfrentar desafíos imposibles para regresar a casa.', 'en_cartelera'),
('El Último Código', 'The Last Code', 'Inglés', TRUE, 'Reino Unido, Estados Unidos', 2026, 118, '+15 años', '2026-04-01', 'Un programador descubre que el código que está desarrollando tiene la capacidad de predecir el futuro, desatando una carrera contra corporaciones poderosas.', 'en_cartelera'),
('Risas en la Ciudad', 'City Laughs', 'Español', FALSE, 'España, Argentina', 2026, 95, 'Apta todo público', '2026-03-20', 'Tres amigos de la infancia se reencuentran después de 20 años y descubren que sus vidas han tomado rumbos inesperadamente cómicos.', 'en_cartelera'),
('Sombras del Pasado', 'Shadows of the Past', 'Inglés', TRUE, 'Estados Unidos', 2026, 130, '+18 años', '2026-04-05', 'Un detective retirado regresa a investigar un caso sin resolver que tiene conexiones con su propia familia y oscuros secretos.', 'en_cartelera'),
('Mundo Animado', 'Animated World', 'Inglés', TRUE, 'Estados Unidos, Japón', 2026, 105, 'Apta todo público', '2026-03-25', 'Un niño descubre que puede entrar en el mundo de los dibujos animados y debe salvar a sus personajes favoritos de un villano digital.', 'en_cartelera');

-- Relaciones película-género
INSERT INTO pelicula_genero VALUES (1, 5), (1, 8), (2, 9), (2, 5), (3, 2), (4, 3), (4, 9), (5, 6), (5, 8);

-- Personas
INSERT INTO personas (nombre, cantidad_peliculas_dirigidas, cantidad_peliculas_actuadas) VALUES
('Roberto García', 5, 0),
('Ana Martínez', 0, 12),
('Carlos López', 3, 8),
('Laura Fernández', 0, 15),
('Miguel Sánchez', 7, 2),
('Patricia Ruiz', 0, 10),
('Diego Torres', 0, 20),
('Sofía Morales', 2, 5);

-- Directores
INSERT INTO directores (pelicula_id, persona_id) VALUES (1, 1), (2, 5), (3, 3), (4, 5), (5, 8);

-- Elenco
INSERT INTO elenco (pelicula_id, persona_id, personaje, orden) VALUES
(1, 2, 'Capitana Elena', 1), (1, 7, 'Dr. Nova', 2), (1, 4, 'Ingeniera Vega', 3),
(2, 3, 'Marcus Cole', 1), (2, 6, 'Dr. Rivera', 2),
(3, 7, 'Pedro', 1), (3, 4, 'Lucía', 2), (3, 2, 'Carmen', 3),
(4, 3, 'Detective Ramos', 1), (4, 6, 'Sara Mendoza', 2),
(5, 8, 'Voz de Leo', 1), (5, 2, 'Voz de Maya', 2);

-- Funciones (semana actual)
INSERT INTO funciones (dia_semana, hora_inicio, sala_id, pelicula_id, fecha, activa) VALUES
('Lunes', '14:00', 1, 1, CURRENT_DATE, TRUE),
('Lunes', '17:00', 2, 1, CURRENT_DATE, TRUE),
('Lunes', '20:00', 1, 2, CURRENT_DATE, TRUE),
('Lunes', '15:00', 3, 3, CURRENT_DATE, TRUE),
('Lunes', '21:00', 3, 4, CURRENT_DATE, TRUE),
('Lunes', '16:00', 4, 5, CURRENT_DATE, TRUE),
('Martes', '14:00', 1, 1, CURRENT_DATE + 1, TRUE),
('Martes', '18:00', 2, 2, CURRENT_DATE + 1, TRUE),
('Martes', '20:30', 1, 4, CURRENT_DATE + 1, TRUE),
('Miércoles', '15:00', 3, 3, CURRENT_DATE + 2, TRUE),
('Miércoles', '19:00', 2, 1, CURRENT_DATE + 2, TRUE);

-- Promociones
INSERT INTO promociones (descripcion, descuento, funcion_id, cine_id, condiciones, activa) VALUES
('Lunes y martes antes de las 18:00 - 50% de descuento', 50.00, 1, 1, 'Válido solo funciones antes de las 18:00 hrs de lunes a jueves', TRUE),
('Entrada gratuita para escolares con uniforme', 100.00, 6, 2, 'Presentar uniforme escolar vigente. Válido funciones de lunes a viernes antes de las 17:00', TRUE),
('Miércoles de cine - 2x1 en todas las salas', 50.00, 10, 1, 'Todos los miércoles, compra 1 entrada y lleva la segunda gratis', TRUE);

-- Opiniones
INSERT INTO opiniones (pelicula_id, nombre_critico, edad, calificacion, comentario, numero_opinion) VALUES
(1, 'María López', 28, 'Muy Buena', 'Efectos visuales impresionantes y una historia que mantiene la tensión. Muy recomendada para fans de la ciencia ficción.', 1),
(1, 'Pedro Soto', 35, 'Obra Maestra', 'Una de las mejores películas de ciencia ficción que he visto. El guion es brillante y las actuaciones son memorables.', 2),
(1, 'Ana Ruiz', 22, 'Buena', 'Entretenida aunque algo predecible en el tercer acto. Los efectos especiales compensan.', 3),
(2, 'Jorge Díaz', 40, 'Muy Buena', 'Thriller tecnológico inteligente con giros inesperados. Gran actuación del protagonista.', 1),
(2, 'Carmen Vega', 31, 'Buena', 'Interesante premisa, aunque se complica innecesariamente al final.', 2),
(3, 'Luis Torres', 45, 'Buena', 'Comedia ligera perfecta para pasar un buen rato. Humor inteligente sin caer en lo vulgar.', 1),
(4, 'Daniela Mora', 33, 'Obra Maestra', 'Cine negro del bueno. Cada escena está cuidadosamente construida.', 1),
(5, 'Valentina Paz', 12, 'Muy Buena', 'Me encantó la animación y la historia es muy divertida. Quiero verla otra vez.', 1);

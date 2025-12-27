CREATE TABLE tareas (
    id serial PRIMARY KEY,
    titulo varchar(255) UNIQUE NOT NULL,
    descripcion TEXT,
);

CREATE TABLE usuarios (
    id serial PRIMARY KEY,
    nombre varchar(255) NOT NULL,
    email varchar(255) UNIQUE NOT NULL,
    password varchar(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_ultima_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


alter table tareas add column usuario_id integer references usuarios(id);

alter table usuarios add column gravatar varchar(255);
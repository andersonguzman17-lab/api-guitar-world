// Importamos Express para construir los servicios web de Guitar World
const express = require('express');
const app = express();

// Permitimos que el servidor reciba y entienda datos en formato JSON
app.use(express.json());

// ==========================================
// BASE DE DATOS SIMULADA EN MEMORIA
// ==========================================

// Lista de usuarios registrados en Guitar World
const usuarios = [];

// Lista inicial con los 6 cursos reales de los especialistas de Guitar World
const cursos = [
    { id: 1, titulo: "Curso 1: Fundamentos Esenciales", temas: ["Partes guitarra", "Cifrado americano", "Uso de púa"] },
    { id: 2, titulo: "Curso 2: Rítmica y Escalas Base", temas: ["Pentatónica", "Power chords", "Palm muting"] },
    { id: 3, titulo: "Curso 3: Expresión y Ligados", temas: ["Hammer-on / Pull-off", "Slides", "Bending"] },
    { id: 4, titulo: "Curso 4: Técnicas de Alta Velocidad", temas: ["Tapping", "Sweep picking", "Arpegios"] },
    { id: 5, titulo: "Curso 5: Teoría y Audio", temas: ["Ecualización", "Escala menor", "Vibrato"] },
    { id: 6, titulo: "Curso 6: Control de Ataque", temas: ["Down picking", "Alternate picking", "Control distorsión"] }
];

// ==========================================
// 1. SERVICIOS DE USUARIOS (AUTENTICACIÓN)
// ==========================================

// Registro de nuevos estudiantes
app.post('/api/usuarios/registro', (req, res) => {
    const { nombre, email, password } = req.body;

    if (!nombre || !email || !password) {
        return res.status(400).json({ mensaje: "Error: Todos los campos son obligatorios" });
    }

    usuarios.push({ id: usuarios.length + 1, nombre, email, password });
    res.status(201).json({ mensaje: "Estudiante registrado exitosamente en Guitar World", estudiante: nombre });
});

// Inicio de sesión de estudiantes
app.post('/api/usuarios/login', (req, res) => {
    const { email, password } = req.body;
    const usuarioEncontrado = usuarios.find(u => u.email === email && u.password === password);

    if (usuarioEncontrado) {
        res.status(200).json({ mensaje: "Autenticación satisfactoria", usuario: usuarioEncontrado.nombre });
    } else {
        res.status(401).json({ mensaje: "Error en la autenticación: correo o contraseña incorrectos" });
    }
});

// ==========================================
// 2. SERVICIOS DE CURSOS DE GUITARRA
// ==========================================

// Obtener el catálogo completo de los 6 cursos (Método GET)
app.get('/api/cursos', (req, res) => {
    res.status(200).json(cursos);
});

// Agregar un nuevo curso al catálogo (Método POST)
app.post('/api/cursos', (req, res) => {
    const { titulo, temas } = req.body;

    if (!titulo || !temas) {
        return res.status(400).json({ mensaje: "Error: Debe enviar el título y los temas del curso" });
    }

    const nuevoCurso = { id: cursos.length + 1, titulo, temas };
    cursos.push(nuevoCurso);
    res.status(201).json({ mensaje: "Nuevo curso agregado correctamente", curso: nuevoCurso });
});

// Encendemos el servidor en el puerto 3000
const PUERTO = 3000;
app.listen(PUERTO, () => {
    console.log(`API de Guitar World corriendo en http://localhost:${PUERTO}`);
});

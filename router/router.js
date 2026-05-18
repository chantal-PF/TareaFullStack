import express from "express";
import bcrypt from "bcrypt";

const router = express.Router();

// Simulación de BD
const users = [];

// REGISTER
router.post("/register", async (req, res) => {

  try {

    const { username, password } = req.body;

    // Validación
    if (!username || !password) {

      return res.status(400).json({
        message: "Faltan datos"
      });

    }

    // Verificar si usuario ya existe
    const userExists = users.find(
      user => user.username === username
    );

    if (userExists) {

      return res.status(409).json({
        message: "El usuario ya existe"
      });

    }
    // Hash de contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear usuario
    const newUser = {
      username,
      password: hashedPassword
    };

    // Guardar usuario
    users.push(newUser);

    res.status(201).json({
      message: "Usuario registrado",
      user: newUser
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// LOGIN
router.post("/login", async (req, res) => {

  try {

    const { username, password } = req.body;

    // Buscar usuario
    const user = users.find(
      user => user.username === username
    );

    if (!user) {

      return res.status(404).json({
        message: "Usuario no encontrado"
      });

    }

    // Comparar contraseña
    const validPassword = await bcrypt.compare(
      password,
      user.password
    );

    if (!validPassword) {

      return res.status(401).json({
        message: "Contraseña incorrecta"
      });

    }

    res.status(200).json({
      message: "Login correcto"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

export default router;
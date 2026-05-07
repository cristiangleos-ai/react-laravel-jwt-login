import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [mensaje, setMensaje] = useState("Cargando...");

  useEffect(() => {
    const login = async () => {
      try {
        const response = await axios.post("http://127.0.0.1:8000/api/login", {
          email: "test@example.com",
          password: "password123",
        });

        console.log("Respuesta del login:", response.data);

        const token = response.data.access_token;

        if (token) {
          localStorage.setItem("token", token);
          setMensaje("Conexión Exitosa con JWT!");
        } else {
          setMensaje("Login correcto, pero no llegó el token");
        }
      } catch (error) {
        console.error("Error completo:", error);

        if (error.response) {
          setMensaje(`Error ${error.response.status}: ${error.response.data.message || "Error del servidor"}`);
        } else if (error.request) {
          setMensaje("Laravel no respondió. Revisa si php artisan serve está activo.");
        } else {
          setMensaje("Error en React/Axios: " + error.message);
        }
      }
    };

    login();
  }, []);

  return (
    <div>
      <h1>React + Laravel API</h1>
      <h2>{mensaje}</h2>
    </div>
  );
}

export default App;
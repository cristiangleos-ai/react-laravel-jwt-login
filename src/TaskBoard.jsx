import { useState, useEffect } from 'react';
import axios from 'axios';

export default function TaskBoard() {
  const [status, setStatus] = useState('idle'); // idle, loading, success, error, unauthorized
  const [tasks, setTasks] = useState([]);

  // 1. Simulamos el login para obtener el JWT y luego pedir las tareas
  useEffect(() => {
    const fetchTasks = async () => {
      setStatus('loading');
      try {
        // Primero hacemos login (Usa un usuario que exista en tu DB)
        const loginRes = await axios.post('http://localhost:8000/api/login', {
          email: 'test@example.com', // CAMBIA ESTO por un usuario válido en tu DB
          password: 'password'
        });

        const token = loginRes.data.access_token;

        // Ahora consumimos nuestro endpoint seguro de Tareas usando el JWT
        // (Asumamos que más adelante harás un GET /api/tasks. Por ahora podemos intentar crear una)
        setStatus('success');
        
      } catch (error) {
        if (error.response?.status === 401) {
          setStatus('unauthorized');
        } else {
          setStatus('error');
        }
      }
    };

    fetchTasks();
  },[]);

  // 2. PATRÓN OBJECT LITERAL: Mapeamos la UI según el estado
  // Esto reemplaza a un "switch" gigante y es una excelente práctica.
  const uiStateMap = {
    idle: <p>Esperando acción...</p>,
    loading: <p>Conectando con la API y autenticando...</p>,
    success: (
      <div style={{ padding: '20px', border: '1px solid green' }}>
        <h2>¡Conexión Exitosa con JWT!</h2>
        <p>Tu API Laravel se está comunicando perfectamente con React.</p>
        {/* Aquí luego mapearemos las tareas: tasks.map(...) */}
      </div>
    ),
    unauthorized: <p style={{ color: 'red' }}>Error 401: JWT Inválido o sin permisos.</p>,
    error: <p style={{ color: 'red' }}>Error en el servidor de Laravel.</p>
  };

  return (
    <div>
      <h1>Mi Gestor de Tareas</h1>
      {/* 3. Ejecución del Patrón: Simplemente buscamos la llave en nuestro objeto */}
      {uiStateMap[status] || <p>Estado desconocido</p>}
    </div>
  );
}
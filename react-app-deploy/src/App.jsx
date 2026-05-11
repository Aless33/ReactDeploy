import { useState, useEffect } from 'react'

function App() {
  const [apiData, setApiData] = useState(null)

  useEffect(() => {
    // Al pasar a AWS, cambiarás localhost por api.alessvill33.com
    fetch('https://api.alessvill33.com/')
      .then(response => response.json())
      .then(data => setApiData(data))
      .catch(error => console.error("Error al conectar con FastAPI:", error));
  }, [])

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Frontend en React ⚛️</h1>
      <p>Este es un frontend optimizado para producción servido con Nginx.</p>
      
      <div style={{ background: '#f4f4f4', padding: '1rem', borderRadius: '8px', marginTop: '20px' }}>
        <h3>Respuesta de la API (FastAPI):</h3>
        {apiData ? (
          <pre>{JSON.stringify(apiData, null, 2)}</pre>
        ) : (
          <p>Cargando datos de la API...</p>
        )}
      </div>
    </div>
  )
}

export default App
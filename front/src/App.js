import React, { useState, useEffect } from 'react';

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    // On récupère les données de ton API Flask
    fetch('http://127.0.0.1:5000/api/status')
      .then(response => response.json())
      .then(json => setData(json))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ textAlign: 'center', padding: '50px', backgroundColor: '#000', color: '#fff', minHeight: '100vh', fontFamily: 'Arial' }}>
      <h1 style={{ color: '#00FFCC', letterSpacing: '2px' }}>SQI-INTELLIGENT</h1>
      <p style={{ color: '#888' }}>Système de gestion d'irrigation - Salé, Maroc</p>

      {data ? (
        <div style={{ border: '2px solid #00FFCC', padding: '30px', borderRadius: '20px', display: 'inline-block', marginTop: '20px', backgroundColor: '#111' }}>
          
          {/* Section Météo Extérieure */}
          <div style={{ marginBottom: '20px' }}>
             <h2 style={{ fontSize: '1.2rem' }}>Météo : <span style={{ color: '#00FFCC' }}>{data.ciel}</span></h2>
             <h2 style={{ fontSize: '1.2rem' }}>Température Air : {data.temperature_air}°C</h2>
          </div>

          <hr style={{ borderColor: '#333', margin: '20px 0' }} />

          {/* Section Capteurs Sol */}
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '1.5rem' }}>Humidité Sol : <span style={{ color: '#00FFCC' }}>{data.humidite}%</span></h2>
          </div>

          <div style={{ padding: '15px', borderRadius: '10px', backgroundColor: data.pompe.includes('ON') ? '#003300' : '#330000' }}>
            <h3 style={{ color: data.pompe.includes('ON') ? '#00FF00' : '#FF0000', margin: 0 }}>
              ÉTAT POMPE : {data.pompe}
            </h3>
          </div>
          
        </div>
      ) : (
        <div style={{ marginTop: '50px' }}>
          <p>Chargement des données en temps réel...</p>
          <div style={{ color: '#00FFCC' }}>⚡</div>
        </div>
      )}
    </div>
  );
}

export default App;
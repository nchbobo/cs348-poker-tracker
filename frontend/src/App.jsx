import { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [locations, setLocations] = useState([]);


  useEffect(() => {
    fetch("http://localhost:8000/locations")
      .then(response => response.json())
      .then(data => setLocations(data))
      .catch(error => console.error("Error fetching locations:", error))
  }, []);


  return (
    <>
      <div>
        <h1>Poker Tracker</h1>
        <ul>
          {/* This maps over your state variable and generates HTML for each row */}
          {locations.map(loc => (
            <li key={loc.location_id}>{loc.name} {loc.is_online ? "(Online)" : "(Live)"}</li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default App

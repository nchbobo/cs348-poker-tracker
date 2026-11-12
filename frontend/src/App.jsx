import { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [locations, setLocations] = useState([]);
  const [gameTypes, setGameTypes] = useState([]);
  const [sessions, setSessions] = useState([]);


  const [formData, setFormData] = useState({
    location_id: '',
    game_id: '',
    date: '',
    buy_in: '',
    cash_out: ''
  })

  useEffect(() => {
    fetch("http://localhost:8000/locations")
      .then(response => response.json())
      .then(data => setLocations(data))
      .catch(error => console.error("Error fetching locations:", error))

    fetch("http://localhost:8000/games-types")
      .then(response => response.json())
      .then(data => setGameTypes(data))
      .catch(error => console.error("Error fetching game types:", error))

      fetchSessions()
  }, []);

  const fetchSessions = () => {
    fetch('http://localhost:8000/sessions')
      .then(res => res.json())
      .then(data => setSessions(data))
      .catch(error => console.error("Error fetching game sessions:", error))
  }


  const submitForm = async (e) => {
    e.preventDefault()

    await fetch('http://localhost:8000/sessions', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(formData)
    })

    fetchSessions()
  }


  return (
    <>
      <div>
        <h1>Poker Tracker</h1>
        <form onSubmit={submitForm}>  
          <select
            value={formData.location_id}
            onChange={(e) => setFormData({...formData, location_id: e.target.value})}
          >
            <option value="">Location</option>

            {locations.map(loc => (
              <option key= {loc.location_id} value={loc.location_id}>
                {loc.name}
              </option>
            ))}
          </select>

          <select
            value={formData.game_id}
            onChange={(e) => setFormData({...formData, game_id: e.target.value})}
          >
            <option value="">Game Type</option>

            {gameTypes.map(game => (
              <option key= {game.game_id} value={game.game_id}>
                {game.name} ({game.blinds})
              </option>
            ))}
          </select>


          <input 
            type="date" 
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})} required/>

          <input 
            type="number" 
            value={formData.buy_in}
            step="0.01"
            placeholder="Buy In Amount"
            onChange={(e) => setFormData({...formData, buy_in: e.target.value})} required/>

            <input 
            type="number" 
            value={formData.cash_out}
            step="0.01"
            placeholder="Cash Out Amount"
            onChange={(e) => setFormData({...formData, cash_out: e.target.value})} required/>

            <button type="submit">Add Session</button>
        </form>
      </div>

      <h1>Sessions</h1>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Location</th>
            <th>Game</th>
            <th>Buy In</th>
            <th>Cash Out</th>
          </tr>
        </thead>

        <tbody>
          {sessions.map(session => (
            <tr key={session.session_id}>
              <td>{session.date}</td>
              <td>{session.location_id}</td>
              <td>{session.game_id}</td>
              <td>{session.buy_in}</td>
              <td>{session.cash_out}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default App

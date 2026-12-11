import { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [locations, setLocations] = useState([]);
  const [gameTypes, setGameTypes] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [editingSessionId, setEditingSessionId] = useState(null);

  const [locationFilter, setLocationFilter] = useState('');
  const [gameFilter, setGameFilter] = useState('');
  const [startDateFilter, setStartDateFilter] = useState('');
  const [endDateFilter, setEndDateFilter] = useState('');

  const [errorMessage, setErrorMessage] = useState('');
  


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
  }, []);

  const fetchSessions = () => {
    const parameters = new URLSearchParams();
    
    if (locationFilter) {
      parameters.append("location_id", locationFilter)
    }
    if (gameFilter) {
      parameters.append("game_id", gameFilter)
    }
    if (startDateFilter) {
      parameters.append("start_date", startDateFilter)
    }
    if (endDateFilter) {
      parameters.append("end_date", endDateFilter)
    }

    fetch(`http://localhost:8000/sessions?${parameters.toString()}`)
      .then(res => res.json())
      .then(data => setSessions(data))
      .catch(error => console.error("Error fetching game sessions:", error))
  }

  useEffect(() => {
    fetchSessions();
  }, [locationFilter, gameFilter, startDateFilter, endDateFilter])

  const sanitizeCashValue = (value) => {
    const num = Number(value);
    if (Number.isFinite(num) && num >= 0) {
      return Number(num.toFixed(2));
    }

    return null;
  };

  const sanitizeDate = (value) => {
    if (typeof value !== "string") {
      return null;
    }

    const trimmedDate = value.trim();

    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmedDate)) {
      return trimmedDate;
    }

    return null;
  };


  const submitForm = async (e) => {
    e.preventDefault()

    const sanitizedPayload = {
      location_id: formData.location_id,
      game_id: formData.game_id,
      date: sanitizeDate(formData.date),
      buy_in: sanitizeCashValue(formData.buy_in),
      cash_out: sanitizeCashValue(formData.cash_out)
    };

    if (
      sanitizedPayload.date == null ||
      sanitizedPayload.buy_in == null ||
      sanitizedPayload.cash_out == null
    ) {
      setErrorMessage("Invalid Date or negative buyin / cashout values");
      return;
    }

    let response;
    if (editingSessionId) {
      response = await fetch(`http://localhost:8000/sessions/${editingSessionId}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(sanitizedPayload)
      })
    }
    else {
      response = await fetch('http://localhost:8000/sessions', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(sanitizedPayload)
      })

    }

    if (!response.ok) {
      const errorData = await response.json();
      setErrorMessage(errorData.message || "An error occurred while submitting the form.");
      return;
    }

    fetchSessions()
    setEditingSessionId(null);
    setFormData({
      location_id: '',
      game_id: '',
      date: '',
      buy_in: '',
      cash_out: ''
    })
    setErrorMessage('');
  }

  const getLocation = (id) => {
    const location = locations.find(loc => loc.location_id === id);

    return location ? location.name : '';
  }

  const getGameName = (id) =>{
    const game = gameTypes.find(g => g.game_id === id)

    return game ? game.name : '';
  }

  const getGameBlinds = (id) =>{
    const game = gameTypes.find(g => g.game_id === id)

    return game ? game.blinds : '';
  }

  const deleteSession = async (session) => {
    await fetch(`http://localhost:8000/sessions/${session.session_id}`, {
      method: 'DELETE'
    });

    fetchSessions()
  }


  const editSession = (session) => {
    setFormData({
      location_id: session.location_id,
      game_id: session.game_id,
      date: session.date,
      buy_in: session.buy_in,
      cash_out: session.cash_out
    });

    setEditingSessionId(session.session_id);
  }


  const totalBuyIn = sessions.reduce((sum, session) => sum + parseFloat(session.buy_in), 0);
  const totalCashOut = sessions.reduce((sum, session) => sum + parseFloat(session.cash_out), 0);
  const totalProfit = totalCashOut - totalBuyIn


  return (
    <>
      <div>
        <h1>Poker Tracker</h1>
        {errorMessage && <p style={{color: 'red'}}>{errorMessage}</p>}
        <form onSubmit={submitForm}>  
          <select
            value={formData.location_id}
            onChange={(e) => setFormData({...formData, location_id: e.target.value})} required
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
            onChange={(e) => setFormData({...formData, game_id: e.target.value})} required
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

            <button type="submit">{editingSessionId ? "Update Session" : "Add Session"}</button>
        </form>
      </div>


      <div>
        <h1>Session Filters</h1>

        <select
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        >
          <option value="">All Locations</option>
          {locations.map(loc => (
            <option
              key={`filter-loc-${loc.location_id}`}
              value={loc.location_id}
            >
              {loc.name}
            </option>
          ))}
        </select>

        <select
          value={gameFilter}
          onChange={(e) => setGameFilter(e.target.value)}
        >
          <option value="">All Games</option>
          {gameTypes.map(game => (
            <option
              key={`filter-game-${game.game_id}`}
              value={game.game_id}
            >
              {game.name} ({game.blinds})
            </option>
          ))}
        </select>

        <input
          type="date"
          value={startDateFilter}
          onChange={(e) => setStartDateFilter(e.target.value)}
        />


        <input
          type="date"
          value={endDateFilter}
          onChange={(e) => setEndDateFilter(e.target.value)}
        />
      </div>


      <div>
          <h1>Statistics</h1>
          <p>Sessions in Filter: {sessions.length}</p>
          <p>Net Profit: ${totalProfit.toFixed(2)}</p>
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
            <th>Modify Session</th>
          </tr>
        </thead>

        <tbody>
          {sessions.map(session => (
            <tr key={session.session_id}>
              <td>{session.date}</td>
              <td>{getLocation(session.location_id)}</td>
              <td>{getGameName(session.game_id)} ({getGameBlinds(session.game_id)})</td>
              <td>${session.buy_in}</td>
              <td>${session.cash_out}</td>
              <td>
                <button onClick={() => editSession(session)}>Edit</button>
                <button onClick={() => deleteSession(session)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default App

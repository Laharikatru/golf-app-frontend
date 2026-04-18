import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [score, setScore] = useState("");
  const [scores, setScores] = useState([]);
  const [draw, setDraw] = useState([]);
  const [charity, setCharity] = useState("Red Cross");

  const BASE_URL = "https://golf-app-backend-c9yw.onrender.com";

  // Signup
  const signup = async () => {
    await fetch(`${BASE_URL}/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username }),
    });
    alert("User created successfully");
  };

  // Add Score
  const addScore = async () => {
    if (!username) {
      alert("Enter username first");
      return;
    }

    if (score < 1 || score > 45) {
      alert("Score must be between 1 and 45");
      return;
    }

    const res = await fetch(`${BASE_URL}/add-score`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        score: Number(score),
      }),
    });

    const data = await res.json();
    setScores(data);
    setScore("");
    alert("Score added successfully");
  };

  // Run Draw
  const runDraw = async () => {
    const res = await fetch(`${BASE_URL}/draw`);
    const data = await res.json();
    setDraw(data);
  };

  // Reset
  const reset = () => {
    setScores([]);
    setDraw([]);
  };

  // Average
  const average =
    scores.length > 0
      ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2)
      : 0;

  // Matches
  const matchCount = scores.filter((s) => draw.includes(s)).length;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>
          Golf Score & Draw Management System
        </h1>

        {/* Username */}
        <input
          style={styles.input}
          placeholder="Enter Username"
          onChange={(e) => setUsername(e.target.value)}
        />
        <button style={styles.button} onClick={signup}>
          Signup
        </button>

        {/* Charity */}
        <select
          style={styles.input}
          value={charity}
          onChange={(e) => setCharity(e.target.value)}
        >
          <option>Red Cross</option>
          <option>Golf Aid</option>
        </select>

        {/* Score */}
        <input
          style={styles.input}
          type="number"
          min="1"
          max="45"
          value={score}
          placeholder="Enter Score (1-45)"
          onChange={(e) => setScore(e.target.value)}
        />
        <button style={styles.button} onClick={addScore}>
          Add Score
        </button>

        {/* Scores */}
        <h3>Last 5 Scores</h3>
        <div style={styles.scoreBox}>
          {scores.map((s, i) => (
            <span
              key={i}
              style={{
                ...styles.score,
                background: draw.includes(s) ? "red" : "#007bff",
              }}
            >
              {s}
            </span>
          ))}
        </div>

        {/* Average */}
        <h3>Average Score: {average}</h3>

        {/* Draw */}
        <button style={styles.drawButton} onClick={runDraw}>
          Run Draw
        </button>

        <h3>Draw Result</h3>
        <div style={styles.scoreBox}>
          {draw.map((d, i) => (
            <span key={i} style={styles.draw}>
              {d}
            </span>
          ))}
        </div>

        {/* Matches */}
        <h3>Matches: {matchCount}</h3>

        {/* Reset */}
        <button style={styles.resetButton} onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "#f4f6f8",
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    width: "350px",
    textAlign: "center",
  },
  title: {
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  drawButton: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    background: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  resetButton: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    background: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  scoreBox: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "8px",
    margin: "10px 0",
  },
  score: {
    color: "white",
    padding: "8px 12px",
    borderRadius: "5px",
  },
  draw: {
    background: "#28a745",
    color: "white",
    padding: "8px 12px",
    borderRadius: "5px",
  },
};

export default App;
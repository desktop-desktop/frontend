import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    { type: "bot", text: "Hello! Ask me anything 💪" }
  ]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("user");
      if (stored && stored !== "undefined") {
        setUser(JSON.parse(stored));
      }
    } catch {
      setUser(null);
    }
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const sendMessage = async () => {
    if (!question.trim()) return;

    const userText = question;
    setQuestion("");

    setMessages(prev => [...prev, { type: "user", text: userText }]);

    try {
      const res = await fetch("http://localhost:8081/ai/ask", {
        method: "POST",
        headers: {
          "Content-Type": "text/plain"
        },
        body: userText
      });

      const data = await res.json();

      setMessages(prev => [...prev, { type: "bot", text: data.answer }]);
    } catch {
      setMessages(prev => [...prev, { type: "bot", text: "Error connecting to AI" }]);
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#050b12", color: "white" }}>

      {/* SIDEBAR */}
      <div style={{
        width: "240px",
        background: "#0b111c",
        padding: "20px",
        borderRight: "1px solid #1f2937"
      }}>
        <h2 style={{ color: "#22e68a" }}>⚡ FITAI</h2>

        <p style={navActive}>Dashboard</p>
        <p style={navItem}>Workouts</p>
        <p style={navItem}>Nutrition</p>
        <p style={navItem}>Progress</p>
        <p style={navItem}>AI Coach</p>

        <div style={{ marginTop: "40px" }}>
          <p style={navItem}>Profile</p>
          <p style={navItem}>Settings</p>
          <p onClick={logout} style={{ color: "#ff6b6b", cursor: "pointer" }}>
            Log out
          </p>
        </div>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, padding: "25px" }}>

        {/* HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <h2>Good Evening 👋</h2>
            <p style={{ color: "#aaa" }}>
              {user?.fullName || user?.email || "User"}
            </p>
          </div>

          <button onClick={logout} style={btnGreen}>
            Logout
          </button>
        </div>

        {/* METRIC CARDS */}
        <div style={grid4}>
          <Card title="Calories Burned" value="568 kcal" />
          <Card title="Weight Progress" value="72.4 kg" />
          <Card title="Daily Steps" value="8,432" />
          <Card title="AI Score" value="86 / 100" />
        </div>

        {/* MAIN GRID */}
        <div style={grid3}>

          {/* AI CHAT */}
          <div style={cardBig}>
            <h3 style={{ color: "#22e68a" }}>AI Coach</h3>

            <div style={chatBox}>
              {messages.map((msg, i) => (
                <p key={i} style={{
                  background: msg.type === "user" ? "#22e68a" : "#111827",
                  color: msg.type === "user" ? "#000" : "#fff",
                  padding: "8px",
                  borderRadius: "8px",
                  marginBottom: "6px",
                  textAlign: msg.type === "user" ? "right" : "left",
                  whiteSpace: "pre-line"
                }}>
                  {msg.text}
                </p>
              ))}
            </div>

            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask FitAI..."
              style={inputStyle}
            />

            <button onClick={sendMessage} style={btnGreen}>
              Ask AI
            </button>
          </div>

          {/* WORKOUT */}
          <div style={cardBig}>
            <h3>Today's Workout</h3>
            <p style={{ color: "#aaa" }}>Push Day</p>

            <ul>
              <li>Bench Press</li>
              <li>Incline Dumbbell</li>
              <li>Push Ups</li>
            </ul>

            <button style={btnGreen}>Start Workout</button>
          </div>

          {/* NUTRITION */}
          <div style={cardBig}>
            <h3>Nutrition</h3>
            <h2 style={{ textAlign: "center" }}>1,842 kcal</h2>

            <p>Protein: 128g</p>
            <p>Carbs: 185g</p>
            <p>Fat: 56g</p>
          </div>
        </div>

      </div>
    </div>
  );
}

/* ✅ SMALL COMPONENTS */
const Card = ({ title, value }) => (
  <div style={cardSmall}>
    <p style={{ color: "#aaa" }}>{title}</p>
    <h3>{value}</h3>
  </div>
);

/* ✅ STYLES */
const navItem = { color: "#cbd5e1", marginTop: "10px" };
const navActive = { color: "#22e68a", fontWeight: "bold", marginTop: "15px" };

const grid4 = {
  display: "grid",
  gridTemplateColumns: "repeat(4,1fr)",
  gap: "15px",
  marginTop: "20px"
};

const grid3 = {
  display: "grid",
  gridTemplateColumns: "1.2fr 1fr 1fr",
  gap: "15px",
  marginTop: "20px"
};

const cardSmall = {
  background: "#0b111c",
  padding: "15px",
  borderRadius: "12px"
};

const cardBig = {
  background: "#0b111c",
  padding: "20px",
  borderRadius: "12px"
};

const chatBox = {
  height: "200px",
  overflowY: "auto",
  marginBottom: "10px"
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "6px",
  background: "#111827",
  color: "white",
  border: "1px solid #333",
  marginBottom: "10px"
};

const btnGreen = {
  width: "100%",
  padding: "10px",
  background: "#22e68a",
  border: "none",
  borderRadius: "6px",
  color: "black",
  fontWeight: "bold",
  cursor: "pointer"
};
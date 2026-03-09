// src/App.js
import React from "react";
import PlayersList from "./PlayersList";

function App() {
  return (
    <div
      className="App"
      style={{
        padding: "20px",
        backgroundColor: "#f0f0f0",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        FIFA Player Cards
      </h1>
      <PlayersList />
    </div>
  );
}

export default App;

import React, { useState } from "react";

function App() {

  const [mood, setMood] = useState("Select your mood");

  return (
    <div style={{textAlign:"center", marginTop:"100px", fontFamily:"Arial"}}>

      <h1>Mood Tracker</h1>

      <h2>{mood}</h2>

      <button onClick={() => setMood("😊 Happy")}>Happy</button>
      <button onClick={() => setMood("😐 Neutral")} style={{margin:"10px"}}>Neutral</button>
      <button onClick={() => setMood("😢 Sad")}>Sad</button>

    </div>
  );
}

export default App;
import React, { useState } from "react";

function App() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const validateForm = (e) => {
    e.preventDefault();

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setMessage("Invalid email format");
      return;
    }

    // Password validation
    if (password.length < 6) {
      setMessage("Password must be at least 6 characters");
      return;
    }

    setMessage("Signup successful!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>

      <h1>Signup Form</h1>

      <form onSubmit={validateForm}>

        <input
          type="text"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button type="submit">Signup</button>

      </form>

      <p>{message}</p>

    </div>
  );
}

export default App;
import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!formData.name || !formData.email || !formData.password) {
      setMessage("All fields are required");
      return;
    }

    // Simulate successful registration
    setMessage("Registration successful!");

    // Clear form
    setFormData({
      name: "",
      email: "",
      password: ""
    });
  };

  return (
    <div style={{ maxWidth: "350px", margin: "60px auto", fontFamily: "Arial" }}>
      <h2>Registration</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px" }}
        />
        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px" }}
        />
        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px" }}
        />
        <br /><br />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            cursor: "pointer"
          }}
        >
          Register
        </button>
      </form>

      {message && (
        <p style={{ marginTop: "15px", color: "green" }}>
          {message}
        </p>
      )}
    </div>
  );
}

export default App;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup) {
      // Save user in localStorage
      localStorage.setItem("user", JSON.stringify({ username, password }));
      alert("Signup successful! Please login.");
      setIsSignup(false);
      setUsername("");
      setPassword("");
    } else {
      const savedUser = JSON.parse(localStorage.getItem("user"));

      if (
        savedUser &&
        username === savedUser.username &&
        password === savedUser.password
      ) {
        navigate("/dashboard", { state: { user: username } });
      } else {
        alert("Invalid credentials!");
      }
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2>{isSignup ? "Create Account" : "Login"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        <p style={{ marginTop: "15px" }}>
          {isSignup ? "Already have an account?" : "New user?"}{" "}
          <span
            onClick={() => setIsSignup(!isSignup)}
            style={styles.link}
          >
            {isSignup ? "Login here" : "Sign up here"}
          </span>
        </p>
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
    background: "#f4f6fb"
  },
  box: {
    background: "white",
    padding: "40px",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    width: "300px",
    textAlign: "center"
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #ccc"
  },
  button: {
    width: "100%",
    padding: "10px",
    borderRadius: "5px",
    border: "none",
    background: "#00c6ff",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  },
  link: {
    color: "#00c6ff",
    cursor: "pointer",
    fontWeight: "bold"
  }
};

export default Login;
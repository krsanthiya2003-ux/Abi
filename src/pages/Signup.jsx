//latest/src/pages/Signup.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
    if (!role || !name || !email || !password) {
      alert("All fields required");
      return;
    }

    const id =
      role === "seeker"
        ? "JS" + Date.now().toString().slice(-4)
        : "JP" + Date.now().toString().slice(-4);

    const user = { role, name, email, password, loginId: id };

    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    alert(`Signup successful!\nYour Login ID: ${id}`);
    navigate("/login");
  };

  return (
    // 🔹 Full window center container
    <div
      style={{
        width:"1400px",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#1e2a38",
      }}
    >
      {/* 🔹 Signup Box */}
      <div
        style={{
          width: "400px",
          padding: "20px",
          backgroundColor: "gray",
          borderRadius: "8px",
          textAlign: "center",
        }}
      >
        <h2>Signup</h2>

        <select
          style={{ width: "35%", padding: "8px" }}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">Select Role</option>
          <option value="seeker">Job Seeker</option>
          <option value="provider">Job Provider</option>
        </select>
        <br /><br />

        <input
          style={{ width: "50%", padding: "8px" }}
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          style={{ width: "50%", padding: "8px" }}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <input
          style={{ width: "50%", padding: "8px" }}
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button
          style={{
            width: "25%",
            padding: "10px",
            backgroundColor: "#2196f3",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
          onClick={handleSignup}
        >
          Signup
        </button>
      </div>
    </div>
  );
}

//latest/src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.loginId === loginId.trim() && u.password === password
    );

    if (!user) {
      alert("Invalid Login ID or Password");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));

    user.role === "provider"
      ? navigate("/provider")
      : navigate("/seeker");
  };

return (
  <div style={styles.page}>
    <div style={styles.box}>
      <h2>Login</h2>

      <input
        style={styles.input}
        placeholder="Login ID"
        onChange={(e) => setLoginId(e.target.value)}
      />

      <input
        style={styles.input}
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button style={styles.btn} onClick={handleLogin}>
        Login
      </button>
    </div>
  </div>
);

}
const styles = {
  page: {
    width:"1300px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
  },
  box: {
    background: "olive",
    padding: "30px",
    borderRadius: "10px",
    width: "300px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
    textAlign: "center",
  },
  input: {
    backgroundcolor: "black",
    width: "100%",
    padding: "8px",
    marginBottom: "15px",
  },
  btn: {
    width: "100%",
    background: "#0a58ca",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

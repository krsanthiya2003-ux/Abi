//latest/src/components/Navbar.jsx
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div style={styles.nav}>
        
             <h2>Smart Job Portal for Freshers</h2>     
 <div>
        <Link to="/">Home</Link>{" | "}
        <Link to="/signup">Signup</Link>{" | "}
        <Link to="/login">Login</Link>
        
      </div>
    </div>
  );
}

const styles = {
  nav: {
    color:"black",
    background: "#ffddaa",
    padding: "15px",
    display: "flex",
    justifyContent: "space-between",
  },
};

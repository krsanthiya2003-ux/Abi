//latest/src/pages/Home.jsx
import Navbar from "../components/Navbar";
import JobCard from "../components/JobCard";

export default function Home() {
  return (
    <>
      <Navbar />

      <div style={styles.hero}>
        <h1>Smart Job Portal for Freshers</h1>
        <p><h3>IT & Office jobs – all in one place 🚀</h3></p>

        <input
          placeholder="Search jobs (React, Java, Office...)"
          style={styles.search}
        />
        <br />
      
      </div>

      <h2 style={{ textAlign: "center" }}>Available Jobs</h2>

      <div style={styles.jobs}>
        <JobCard title="Frontend Intern" company="Tech Solutions" skill="React" />
        <JobCard title="Backend Intern" company="Tech Solutions" skill="Node JS" />
        <JobCard title="Web Intern" company="Startup Company" skill="HTML CSS" />
        <JobCard title="FullStack Intern" company="Startup Company" skill="JavaScript Must" />
      </div>
    </>
  );
}

const styles = {
  hero: {
    width:"1110px",
    color:"black",
    background: "linear-gradient(to right,#4facfe,#00f2fe)",
    padding: "120px",
    textAlign: "center",
  },
  search: {
    padding: "10px",
    width: "60%",
  },
  btn: {
    background:"blue",
    marginTop: "15px",
    padding: "10px 20px",
  },
  jobs: {
    color:"black",
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    margin: "40px",
  },
};

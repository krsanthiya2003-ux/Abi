//latest/src/components/JobCard.jsx
export default function JobCard({ title, company, skill }) {
  return (
    <div style={styles.card}>
      <h3>{title}</h3>
      <p>Company: {company}</p>
      <p>Skill: {skill}</p>
      <button>Apply Now</button>
    </div>
  );
}

const styles = {
  card: {
    background: "#ffb6c1",
    padding: "20px",
    width: "220px",
    borderRadius: "10px",
    textAlign: "center",
  },
};

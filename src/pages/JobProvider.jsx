//latest/src/pages/JobProvider.jsx
import { useState } from "react";

export default function JobProvider() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [skill, setSkill] = useState("");

  const addJob = () => {
    if (!title || !company || !skill) {
      alert("Fill all fields");
      return;
    }

    const newJob = {
      id: Date.now(),
      title,
      company,
      skill,
      provider: user.name,
    };

    const jobs = JSON.parse(localStorage.getItem("jobs")) || [];
    jobs.push(newJob);
    localStorage.setItem("jobs", JSON.stringify(jobs));

    alert("Job added successfully");

    setTitle("");
    setCompany("");
    setSkill("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Welcome {user?.name}</h2>

      <input placeholder="Job Title" value={title} onChange={(e) => setTitle(e.target.value)} /><br /><br />
      <input placeholder="Company Name" value={company} onChange={(e) => setCompany(e.target.value)} /><br /><br />
      <input placeholder="Skill Required" value={skill} onChange={(e) => setSkill(e.target.value)} /><br /><br />

      <button onClick={addJob}>Add Job</button>
    </div>
  );
}

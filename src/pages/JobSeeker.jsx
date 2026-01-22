//latest/src/pages/JobSeeker.jsx
import { useEffect, useState } from "react";

export default function JobSeeker() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const [jobs, setJobs] = useState([]);
  const [applyId, setApplyId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    resume: null,
  });

  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
    setJobs(storedJobs);
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "resume") {
      setFormData({ ...formData, resume: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const submitApplication = (job) => {
    const { name, email, phone, resume } = formData;

    if (!name || !email || !phone || !resume) {
      alert("Please fill all fields");
      return;
    }

    const applications =
      JSON.parse(localStorage.getItem("applications")) || [];

    applications.push({
      jobTitle: job.title,
      company: job.company,
      seekerName: name,
      seekerEmail: email,
      seekerPhone: phone,
      resumeName: resume.name,
    });

    localStorage.setItem("applications", JSON.stringify(applications));

    alert("Job applied successfully ✅");

    setApplyId(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      resume: null,
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>
        Welcome {user?.name}
      </h2>

      {/* 🔥 HORIZONTAL JOB LIST */}
      <div style={styles.jobContainer}>
        {jobs.map((job) => (
          <div key={job.id} style={styles.card}>
            <h3>{job.title}</h3>
            <p><b>Company:</b> {job.company}</p>
            <p><b>Skill:</b> {job.skill}</p>

            <button onClick={() => setApplyId(job.id)}>
              Apply Now
            </button>

            {applyId === job.id && (
              <div style={styles.form}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email ID"
                  value={formData.email}
                  onChange={handleChange}
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                />

                {/* Resume Upload */}
                <input
                  type="file"
                  name="resume"
                  accept=".pdf,.doc,.docx"
                  onChange={handleChange}
                />

                {/* 🔥 FILE NAME DISPLAY */}
                {formData.resume && (
                  <p style={{ fontSize: "12px", color: "green" }}>
                    Selected File: {formData.resume.name}
                  </p>
                )}

                <button onClick={() => submitApplication(job)}>
                  Submit Application
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  jobContainer: {
    color:"black",
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: "30px",
  },
  card: {
    background: "lightpink",
    padding: "15px",
    width: "280px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
  },
  form: {
  marginTop: "10px",
  background: "linear-gradient(to right, #2193b0, #6dd5ed)", // BLUE BOX
  padding: "12px",
  borderRadius: "10px",

  display: "flex",
  flexDirection: "column",
  gap: "8px",

  alignItems: "center",   // 🔥 CENTER CONTENT
},

  
};

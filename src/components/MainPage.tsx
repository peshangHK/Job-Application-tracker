import { useState, useEffect } from "react";
import { Job } from "../types";
import JobForm from "./JobForm";
import JobCard from "./JobCard";
import StatusChart from "./StatusChart";
import { exportJobsToCSV } from "../util/exportToCSV";
import { useAuth } from "@/hooks/useAuth";
import { getJobsForUser } from '../firebase/jobs';
import styles from "./MainPage.module.css";
import Login from "@/app/login/page";

const statuses = ["All", "Applied", "Interviewing", "Offer", "Rejected"];

function MainPage() {
  const user = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  
  const [filter, setFilter] = useState<string>("All");
  const [darkMode, setDarkMode] = useState(false);
  
  const loadJobs = async () => {
    if (user) {
      const userJobs = await getJobsForUser(user.uid);
      setJobs(userJobs);
    }
  };

  useEffect(() => {
    loadJobs();
  }, [user]);
  
  const filteredJobs =
    filter === "All" ? jobs : jobs.filter((job) => job.status === filter);

  const handleDeleteJob = (id: string) => {
    setJobs((prev) => prev.filter((job) => job.id !== id));
  };   
  if (!user) {
    return <Login />;
  }
 
  return (
    <div className={`${styles.container} ${darkMode ? styles.dark : ""}`}>
      <div className={styles.header}>
        <h1>Job Application Tracker</h1>
        <button onClick={() => setDarkMode(!darkMode)}
          className={darkMode ? styles.btnDark : styles.btnLight}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>
      <div className={styles.controls}>
        <label htmlFor="filter">Filter by Status: </label>
        <select 
          id="filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          {statuses.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </div>

      <JobForm onJobAdded={loadJobs}/>

      <section className={styles.jobList}>
        {filteredJobs.length === 0 ? (
          <p>No job applications found.</p>
        ) : (
          filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} onDelete={handleDeleteJob} />
          ))
        )}
      </section>  
      <StatusChart jobs={jobs} />
      <button onClick={() => exportJobsToCSV(jobs)} className={styles.btn}>
  📥 Export CSV
</button>
    </div>
  );
}

export default MainPage;

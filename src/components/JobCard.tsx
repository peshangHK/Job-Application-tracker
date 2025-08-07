import { Job } from "../types";
import styles from "./JobCard.module.css";
interface Props {
  job: Job;
  onDelete: (id: string) => void;
}

export default function JobCard({ job, onDelete }: Props) {
  const statusColor: Record<Job["status"], string> = {
    Applied: styles.darkB2,
    Interviewing: styles.balance,
    Offer: styles.green1,
    Rejected: styles.darkB3,
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3>{job.position}</h3>
        <span
          className={styles.status}
          style={{ backgroundColor: styles.darkB1, color: styles.darkB3 
            //statusColor[job.status] 
          }}
        >
          {job.status}
        </span>
      </div>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location || "—"}</p>
      <p><strong>Date:</strong> {job.date}</p>
      <button onClick={() => onDelete(job.id)}>Delete</button>
    </div>
  );
}

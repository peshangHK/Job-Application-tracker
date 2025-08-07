
export type JobStatus = "Applied" | "Interviewing" | "Offer" | "Rejected";
export interface Job {
  id: string;
  company: string;
  position: string;
  location: string;
  date: string;
  status: JobStatus;
}

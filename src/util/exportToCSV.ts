import { Job } from "../types";

export function exportJobsToCSV(jobs: Job[]) {
  const headers = ["Company", "Position", "Status", "Date"];
  const rows = jobs.map((job) => [
    job.company,
    job.position,
    job.status,
    new Date(job.date).toLocaleDateString(),
  ]);

  const csvContent =
    [headers, ...rows].map((row) => row.join(",")).join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.setAttribute("href", url);
  link.setAttribute("download", "job_applications.csv");
  link.click();
}

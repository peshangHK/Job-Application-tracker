import { Job } from "../types";

const STORAGE_KEY = "job-tracker-jobs";

export function saveJobsToStorage(jobs: Job[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
}

export function loadJobsFromStorage(): Job[] {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

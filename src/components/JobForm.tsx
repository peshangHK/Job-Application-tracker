import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { addJob } from '../firebase/jobs';
import { JobStatus } from '../types';
import classes from "./JobForm.module.css";

interface JobFormProps {
  onJobAdded: () => void;
}

const JobForm = ({ onJobAdded }: JobFormProps) => {
  const user = useAuth();
  const [company, setCompany] = useState('');
  const [position, setPosition] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState<JobStatus>('Applied');
  let added = false;
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return alert('You must be logged in');

    const jobData = { company, position, location, date, status };
    try {
      await addJob(user.uid, jobData);
      added = true;
      // Clear fields
      setCompany('');
      setPosition('');
      setLocation('');
      setDate('');
      setStatus('Applied');
      onJobAdded(); // reloadig important!
      added = false;
    } catch (err) {
      alert('Error saving job.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className={classes.myForm}>
      <input value={company} onChange={e => setCompany(e.target.value)} 
      placeholder="Company" />
      <input value={position} onChange={e => setPosition(e.target.value)} 
      placeholder="Position" />
      <input value={location} onChange={e => setLocation(e.target.value)} 
      placeholder="Location" />
      <input value={date} type="date" onChange={e => setDate(e.target.value)} />
      <select value={status} onChange={e => setStatus(e.target.value as JobStatus)}>
        <option value="Applied">Applied</option>
        <option value="Interviewing">Interviewing</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>
      <button type="submit">Add Job</button>
      {added && <p style={{color: "green"}}>a new job is added</p>}
    </form>
  );
};

export default JobForm;

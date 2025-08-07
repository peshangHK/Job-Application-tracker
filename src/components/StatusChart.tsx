import { Job } from "../types";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import {useState, useEffect} from "react";
import styles from "./JobCard.module.css";

ChartJS.register(ArcElement, Tooltip, Legend);

interface Props {
  jobs: Job[];
}

export default function StatusChart({ jobs }: Props) {
  const statusCounts: Record<string, number> = {
    Applied: 0,
    Interviewing: 0,
    Offer: 0,
    Rejected: 0,
  };

  jobs.forEach((job) => {
    statusCounts[job.status]++;
  });
 const options = {
  plugins: {
    legend: {
        labels: {
          color: styles.balance, 
        },
      },
    tooltip: {
      bodyColor: styles.green1, 
      titleColor: styles.balance,
    },
  },
};
  const data = {
    labels: Object.keys(statusCounts),
    datasets: [
      {
        data: Object.values(statusCounts),
        backgroundColor: [styles.darkB1, styles.balance, styles.green1, 
          styles.darkB3],
        borderWidth: 1,
      },
    ],
  };
  const [key, setKey] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setKey(prevKey => prevKey + 1); 
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  return (
    <div style={{ maxWidth: "75%", margin: "2rem auto", alignContent: "center",
      color: "red"
    }}>
      <Pie key={key} data={data} options={options} />
    </div>
  );
}

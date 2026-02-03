import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const NDWIChart = () => {
  const data = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [
      {
        label: "NDWI Index",
        data: [0.38, 0.34, 0.29, 0.25],
        borderColor: "#1565c0",
        backgroundColor: "rgba(21,101,192,0.2)",
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <div style={{ height: "80vh", padding: "20px" }}>
      <h2>💧 NDWI – Water Stress Trend</h2>
      <Line data={data} options={options} />
    </div>
  );
};

export default NDWIChart;

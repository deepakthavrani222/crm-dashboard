import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend, Title);

const Chart = ({ data, title }) => {
  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      tooltip: { enabled: true },
      title: {
        display: true,
        text: title,
        font: { size: 18 },
      },
    },
  };

  return (
    <div style={{ width: "100%", maxWidth: "600px", marginTop: "20px" }}>
      <Bar data={data} options={options} />
    </div>
  );
};

export default Chart;

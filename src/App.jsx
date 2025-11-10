import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Card from "./components/Card";
import Chart from "./components/Chart";
import "./style.css";

function App() {
  const [leads, setLeads] = useState([
    { id: 1, name: "John Doe", status: "New" },
    { id: 2, name: "Jane Smith", status: "Contacted" },
    { id: 3, name: "Mike Johnson", status: "New" },
    { id: 4, name: "Alice Brown", status: "Qualified" },
  ]);

  const deals = [
    { id: 1, lead: "John Doe", amount: 5000, status: "Closed" },
    { id: 2, lead: "Jane Smith", amount: 7000, status: "Pending" },
  ];

  const customers = [
    { id: 1, name: "John Doe" },
    { id: 2, name: "Alice Johnson" },
  ];

  const revenue = deals.reduce((total, deal) => total + deal.amount, 0);

  const leadStatusData = {
    labels: ["New", "Contacted", "Qualified"],
    datasets: [
      {
        label: "Leads",
        data: [
          leads.filter(l => l.status === "New").length,
          leads.filter(l => l.status === "Contacted").length,
          leads.filter(l => l.status === "Qualified").length,
        ],
        backgroundColor: ["#2563eb", "#10b981", "#f59e0b"],
      },
    ],
  };

  const handleCardClick = (type) => {
    if (type === "Leads")
      alert(
        "Leads:\n" + leads.map(l => l.name + " (" + l.status + ")").join("\n")
      );
    if (type === "Deals")
      alert(
        "Deals:\n" +
          deals.map(d => d.lead + " - " + d.status + " - ₹" + d.amount).join("\n")
      );
  };

  return (
    <div className="dashboard">
      <Sidebar />
      <main className="main">
        <h1>CRM Dashboard</h1>

        <div className="cards">
          <Card
            title="Total Leads"
            value={leads.length}
            onClick={() => handleCardClick("Leads")}
          />
          <Card
            title="Deals"
            value={deals.length}
            onClick={() => handleCardClick("Deals")}
          />
          <Card title="Customers" value={customers.length} />
          <Card title="Revenue" value={`₹${revenue}`} />
        </div>

        <h2>Leads by Status</h2>
        <Chart data={leadStatusData} title="Leads by Status" />
      </main>
    </div>
  );
}

export default App;

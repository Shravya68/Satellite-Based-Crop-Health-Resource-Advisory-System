import React from "react";

const AdvisoryTable = () => {
  const data = [
    {
      date: "Today",
      condition: "Low NDWI",
      advice: "Increase irrigation in next 48 hours 💧",
    },
    {
      date: "+3 Days",
      condition: "Good NDVI",
      advice: "Crop growth is healthy 🌱",
    },
    {
      date: "+7 Days",
      condition: "Rising Temperature",
      advice: "Monitor soil moisture 🌡",
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>📋 Crop Advisory</h2>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Condition</th>
            <th>Recommended Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              <td>{row.date}</td>
              <td>{row.condition}</td>
              <td>{row.advice}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
};

export default AdvisoryTable;

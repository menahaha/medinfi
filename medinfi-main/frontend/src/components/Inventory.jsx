import React, { useState, useEffect } from "react";
import styles from "../styles.module.css";

export default function Inventory() {
  const [medicines, setMedicines] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("medinfi_medicines");
    if (stored) setMedicines(JSON.parse(stored));
  }, []);

  return (
    <div className={styles.mainContent} style={{ padding: "16px" }}>
      <h2 style={{ color: "#5b21b6", marginBottom: "16px" }}>Inventory</h2>
      {medicines.length === 0 ? (
        <p>No medicines in inventory.</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Patient</th>
              <th>Stock</th>
              <th>Expiry Date</th>
              <th>Next Dose</th>
            </tr>
          </thead>
          <tbody>
            {medicines.map((m) => (
              <tr key={m.id}>
                <td>{m.name}</td>
                <td>{m.patient}</td>
                <td>{m.stock}</td>
                <td>{m.expiryDate}</td>
                <td>{new Date(m.nextDose).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

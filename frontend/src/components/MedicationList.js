import React from "react";
import "./MedicationList.css";

function MedicationList({ medications, onDelete }) {

  if (medications.length === 0) {
    return <p>No medications added yet.</p>;
  }

  return (

    <div>

      {medications.map((med) => (

        <div key={med.id} className="med-card">

          <h3>{med.name}</h3>

          <p>Dosage: {med.dosage}</p>

          <p>Time: {med.time}</p>

          <p>
            {med.start_date} - {med.end_date}
          </p>

          <p>{med.notes}</p>

          <button
            onClick={() => onDelete(med.id)}
          >
            Delete
          </button>

        </div>

      ))}

    </div>

  );
}

export default MedicationList;
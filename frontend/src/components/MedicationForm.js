import React, { useState } from "react";
import "./MedicationForm.css";

function MedicationForm({ onAdd }) {
  const [name, setName] = useState("");
  const [dosage, setDosage] = useState("");
  const [time, setTime] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !name ||
      !dosage ||
      !time ||
      !startDate ||
      !endDate
    ) {
      alert("Please fill out all required fields.");
      return;
    }

    onAdd({
      name,
      dosage,
      time,
      start_date: startDate,
      end_date: endDate,
      notes,
    });

    setName("");
    setDosage("");
    setTime("");
    setStartDate("");
    setEndDate("");
    setNotes("");
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Medication Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Dosage"
        value={dosage}
        onChange={(e) => setDosage(e.target.value)}
      />

      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <input
        type="date"
        value={startDate}
        onChange={(e) => setStartDate(e.target.value)}
      />

      <input
        type="date"
        value={endDate}
        onChange={(e) => setEndDate(e.target.value)}
      />

      <textarea
        placeholder="Notes (Optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <button type="submit">
        Add Medication
      </button>

    </form>
  );
}

export default MedicationForm;
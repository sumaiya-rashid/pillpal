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

    <form onSubmit={handleSubmit} className="med-form">


      <div className="field">

        <label>
          💊 Medication Name
        </label>

        <input
          type="text"
          placeholder="Example: Vitamin D"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

      </div>



      <div className="field">

        <label>
          ✨ Dosage
        </label>

        <input
          type="text"
          placeholder="Example: 500 mg"
          value={dosage}
          onChange={(e)=>setDosage(e.target.value)}
        />

      </div>



      <div className="field">

        <label>
          ⏰ Reminder Time
        </label>

        <input
          type="time"
          value={time}
          onChange={(e)=>setTime(e.target.value)}
        />

      </div>



      <div className="date-row">

        <div className="field">

          <label>
            🌱 Start Date
          </label>

          <input
            type="date"
            value={startDate}
            onChange={(e)=>setStartDate(e.target.value)}
          />

        </div>



        <div className="field">

          <label>
            🌸 End Date
          </label>

          <input
            type="date"
            value={endDate}
            onChange={(e)=>setEndDate(e.target.value)}
          />

        </div>


      </div>



      <div className="field">

        <label>
          📝 Notes
        </label>


        <textarea
          placeholder="Anything important..."
          value={notes}
          onChange={(e)=>setNotes(e.target.value)}
        />


      </div>



      <button type="submit">

        Add Medication 

      </button>


    </form>

  );

}

export default MedicationForm;
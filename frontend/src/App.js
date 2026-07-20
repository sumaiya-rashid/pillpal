import React, { useEffect, useState } from "react";
import "./App.css";

import MedicationForm from "./components/MedicationForm";
import MedicationList from "./components/MedicationList";

import {
  getMedications,
  addMedication,
  deleteMedication,
} from "./api";

function App() {
  const [medications, setMedications] = useState([]);

  useEffect(() => {
    fetchMedications();
  }, []);

  const fetchMedications = async () => {
    try {
      const data = await getMedications();
      setMedications(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleAdd = async (medication) => {
    try {
      const newMedication = await addMedication(medication);

      setMedications([...medications, newMedication]);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteMedication(id);

      setMedications(
        medications.filter((med) => med.id !== id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="App">
      <h1>💊 PillPal</h1>

      <p>Never miss a dose again.</p>

      <MedicationForm onAdd={handleAdd} />

      <MedicationList
        medications={medications}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
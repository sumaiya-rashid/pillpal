import React, { useEffect, useState } from "react";
import "./App.css";

import MedicationForm from "./components/MedicationForm";
import MedicationList from "./components/MedicationList";

import {
  getMedications,
  addMedication,
  deleteMedication,
  updateMedication,
} from "./api";

function App() {
  const [medications, setMedications] = useState([]);
  const [editingMedication, setEditingMedication] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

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
      <div className="app-container">

        <header className="header">
          <h1>PillPal</h1>
          <p>Your daily wellness companion</p>
        </header>


        <section className="welcome-card">

          <div>
            <h2>Good to see you ✨</h2>
            <p>
              Stay consistent with your medication routine.
            </p>
          </div>

          <div className="progress-circle">
            💊
          </div>

        </section>


        <main className="main-content">

          <section className="form-section">

            <h2>
              Add New Medication
            </h2>

            <MedicationForm 
              onAdd={handleAdd}
            />

          </section>



          <section className="list-section">

            <h2>
              My Medications 🌷
            </h2>

            <MedicationList
              medications={medications}
              onDelete={handleDelete}
            />

          </section>


        </main>


      </div>
    );
}   
export default App;

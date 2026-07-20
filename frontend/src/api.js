const API_URL = "http://127.0.0.1:8000/api";

export async function getMedications() {
  const response = await fetch(`${API_URL}/medications/`);

  return response.json();
}

export async function addMedication(medication) {
  const response = await fetch(`${API_URL}/medications/`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(medication),
  });

  return response.json();
}

export async function deleteMedication(id) {
  await fetch(`${API_URL}/medications/${id}/`, {
    method: "DELETE",
  });
}
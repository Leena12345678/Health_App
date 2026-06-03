import { useEffect, useState } from "react";

function PatientForm({ onSubmit, editingPatient }) {
  const emptyPatient = {
    full_name: "",
    dob: "",
    email: "",
    glucose: "",
    haemoglobin: "",
    cholesterol: "",
  };

  const [patient, setPatient] = useState(emptyPatient);

  useEffect(() => {
    if (editingPatient) {
      setPatient({
        full_name: editingPatient.full_name || "",
        dob: editingPatient.dob || "",
        email: editingPatient.email || "",
        glucose: editingPatient.glucose || "",
        haemoglobin: editingPatient.haemoglobin || "",
        cholesterol: editingPatient.cholesterol || "",
      });
    } else {
      setPatient(emptyPatient);
    }
  }, [editingPatient]);

  const handleChange = (e) => {
    setPatient({
      ...patient,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(patient);
     setPatient(emptyPatient);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="full_name"
        placeholder="Full Name"
        value={patient.full_name}
        onChange={handleChange}
        required
      />

      <input
        type="date"
        name="dob"
        value={patient.dob}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={patient.email}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        step="0.1"
        name="glucose"
        placeholder="Glucose"
        value={patient.glucose}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        step="0.1"
        name="haemoglobin"
        placeholder="Haemoglobin"
        value={patient.haemoglobin}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        step="0.1"
        name="cholesterol"
        placeholder="Cholesterol"
        value={patient.cholesterol}
        onChange={handleChange}
        required
      />

      <button type="submit">
        Save Patient
      </button>
    </form>
  );
}

export default PatientForm;
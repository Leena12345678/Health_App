import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import PatientForm from './components/PatientForm';
import PatientList from './components/PatientList';
import patientService from './services/patientService';
import './App.css';

function App() {
   const [patients, setPatients] = useState([]);
  const [editingPatient, setEditingPatient] = useState(null);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    const response =
      await patientService.getPatients();

    setPatients(response.data);
  };

  const savePatient = async (patient) => {
  try {
    if (editingPatient) {
      await patientService.updatePatient(
        editingPatient.id,
        patient
      );

      setEditingPatient(null);
    } else {
      await patientService.createPatient(patient);
    }

    await loadPatients();

  } catch (error) {
    console.error(error);
  }
};

  const deletePatient = async (id) => {
    await patientService.deletePatient(id);
    loadPatients();
  };

  return (
    <div className="container">
      <Navbar />

      <PatientForm
        onSubmit={savePatient}
        editingPatient={editingPatient}
      />

      <PatientList
         patients={patients}
         onDelete={deletePatient}
        onEdit={(patient) => setEditingPatient(patient)}
      />
    </div>
  );
}

export default App;

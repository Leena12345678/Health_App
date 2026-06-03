function PatientList({
  patients,
  onDelete,
  onEdit
}) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>DOB</th>
          <th>Email</th>
          <th>Glucose</th>
          <th>Haemoglobin</th>
          <th>Cholesterol</th>
          <th>Remarks</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {patients.map((patient) => (
          <tr key={patient.id}>
            <td>{patient.full_name}</td>
            <td>{patient.dob}</td>
            <td>{patient.email}</td>
            <td>{patient.glucose}</td>
            <td>{patient.haemoglobin}</td>
            <td>{patient.cholesterol}</td>
            <td>{patient.remarks}</td>

            <td>
              <button
                onClick={() => onEdit(patient)}
              >
                Edit
              </button>

              <button
                onClick={() => onDelete(patient.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default PatientList;
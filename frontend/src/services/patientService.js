import axios from "axios";

const API_URL = "http://127.0.0.1:8000/patients";

const getPatients = () => {
  return axios.get(API_URL);
};

const createPatient = (patient) => {
  return axios.post(API_URL, patient);
};

const updatePatient = (id, patient) => {
  return axios.put(`${API_URL}/${id}`, patient);
};

const deletePatient = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};

export default {
  getPatients,
  createPatient,
  updatePatient,
  deletePatient,
};
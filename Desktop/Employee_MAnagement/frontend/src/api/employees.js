import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
});

export const getEmployees = async () => (await api.get('/employees')).data;
export const getEmployee = async (id) => (await api.get(`/employees/${id}`)).data;
export const createEmployee = async (employee) => (await api.post('/employees', employee)).data;
export const updateEmployee = async (id, employee) =>
  (await api.put(`/employees/${id}`, employee)).data;
export const deleteEmployee = async (id) => api.delete(`/employees/${id}`);

export function getErrorMessage(error) {
  return error.response?.data?.message
    || error.response?.data?.detail
    || error.message
    || 'Something went wrong. Please try again.';
}

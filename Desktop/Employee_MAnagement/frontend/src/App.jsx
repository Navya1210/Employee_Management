import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import CounterPage from './pages/CounterPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import EmployeeFormPage from './pages/EmployeeFormPage.jsx';
import EmployeesPage from './pages/EmployeesPage.jsx';
import HomePage from './pages/HomePage.jsx';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/employees" element={<EmployeesPage />} />
        <Route path="/employees/new" element={<EmployeeFormPage />} />
        <Route path="/employees/:id/edit" element={<EmployeeFormPage />} />
        <Route path="/counter" element={<CounterPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

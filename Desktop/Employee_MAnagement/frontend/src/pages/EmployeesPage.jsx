import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { deleteEmployee, getEmployees, getErrorMessage } from '../api/employees.js';

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

export default function EmployeesPage() {
  const location = useLocation();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(location.state?.notice || '');

  async function loadEmployees() {
    setLoading(true);
    setError('');
    try {
      setEmployees(await getEmployees());
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadEmployees(); }, []);

  async function handleDelete(employee) {
    if (!window.confirm(`Delete ${employee.name}? This action cannot be undone.`)) return;
    setError('');
    setNotice('');
    try {
      await deleteEmployee(employee.id);
      setEmployees((current) => current.filter((item) => item.id !== employee.id));
      setNotice(`${employee.name} has been removed.`);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }

  return (
    <section>
      <div className="page-heading heading-with-action"><div><span className="eyebrow">THE DIRECTORY</span><h1>Your <span>people.</span></h1><p>Everyone on the team, together in one place.</p></div><Link className="button button-primary" to="/employees/new"><span>＋</span> Add employee</Link></div>
      {error && <div className="alert alert-error" role="alert"><strong>Something went wrong.</strong> {error}</div>}
      {notice && <div className="alert alert-success" role="status">{notice}</div>}
      <div className="panel directory-panel">
        <div className="directory-toolbar"><div><span className="eyebrow">EMPLOYEE DIRECTORY</span><h2>All employees <span className="result-count">{loading ? '…' : employees.length}</span></h2></div><button className="button button-outline" onClick={loadEmployees} disabled={loading}><span aria-hidden="true">↻</span> Refresh</button></div>
        <div className="table-scroll"><table><thead><tr><th>EMPLOYEE</th><th>DEPARTMENT</th><th>EMAIL ADDRESS</th><th>ANNUAL SALARY</th><th><span className="sr-only">Actions</span></th></tr></thead>
          <tbody>{loading ? <tr><td className="table-message" colSpan="5">Loading employees…</td></tr> : employees.length ? employees.map((employee) => (
            <tr key={employee.id}><td><div className="table-person"><span className="avatar person-avatar">{employee.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</span><div><strong>{employee.name}</strong><small>Employee #{employee.id}</small></div></div></td><td><span className="department-pill">{employee.department}</span></td><td><a className="email-link" href={`mailto:${employee.email}`}>{employee.email}</a></td><td className="salary-cell">{currency.format(Number(employee.salary))}</td><td><div className="row-actions"><Link className="action-button" to={`/employees/${employee.id}/edit`} aria-label={`Edit ${employee.name}`}>Edit</Link><button className="action-button action-delete" onClick={() => handleDelete(employee)} aria-label={`Delete ${employee.name}`}>Delete</button></div></td></tr>
          )) : <tr><td colSpan="5"><div className="empty-state table-empty"><span className="empty-icon">✳</span><strong>No employees yet</strong><span>Add your first teammate to get started.</span><Link to="/employees/new">Add an employee →</Link></div></td></tr>}</tbody>
        </table></div>
        <div className="table-footer"><span>Showing <strong>{loading ? '—' : employees.length}</strong> {employees.length === 1 ? 'employee' : 'employees'}</span><span>People make the place.</span></div>
      </div>
    </section>
  );
}

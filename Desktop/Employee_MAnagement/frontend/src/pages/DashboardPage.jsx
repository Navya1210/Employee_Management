import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getEmployees, getErrorMessage } from '../api/employees.js';

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export default function DashboardPage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getEmployees()
      .then(setEmployees)
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false));
  }, []);

  const departments = [...new Set(employees.map((employee) => employee.department))];
  const averageSalary = employees.length
    ? employees.reduce((total, employee) => total + Number(employee.salary), 0) / employees.length
    : 0;
  const departmentCounts = departments.map((department) => ({
    department,
    count: employees.filter((employee) => employee.department === department).length,
  })).sort((a, b) => b.count - a.count);
  const maxDepartmentCount = Math.max(1, ...departmentCounts.map((item) => item.count));

  return (
    <section>
      <div className="page-heading heading-with-action">
        <div><span className="eyebrow">OVERVIEW</span><h1>Your team, <span>in focus.</span></h1><p>A clear snapshot of the people who make your work matter.</p></div>
        <Link className="button button-primary" to="/employees/new"><span>＋</span> Add employee</Link>
      </div>

      {error && <div className="alert alert-error" role="alert"><strong>Couldn’t load your dashboard.</strong> {error} Check that the backend and database are running.</div>}

      <div className="stats-grid">
        <article className="stat-card stat-card-blue"><div className="stat-top"><span>TOTAL EMPLOYEES</span><span className="stat-icon">♙</span></div><strong>{loading ? '—' : employees.length}</strong><span className="stat-foot"><i className="tiny-dot blue-dot" /> Current team size</span><span className="stat-watermark">01</span></article>
        <article className="stat-card stat-card-peach"><div className="stat-top"><span>AVERAGE SALARY</span><span className="stat-icon">＄</span></div><strong>{loading ? '—' : currency.format(averageSalary)}</strong><span className="stat-foot"><i className="tiny-dot peach-dot" /> Across all employees</span><span className="stat-watermark">02</span></article>
        <article className="stat-card stat-card-green"><div className="stat-top"><span>DEPARTMENTS</span><span className="stat-icon">⌘</span></div><strong>{loading ? '—' : departments.length}</strong><span className="stat-foot"><i className="tiny-dot green-dot" /> Distinct departments</span><span className="stat-watermark">03</span></article>
      </div>

      <div className="dashboard-panels">
        <article className="panel department-panel">
          <div className="panel-heading"><div><span className="eyebrow">TEAM BREAKDOWN</span><h2>Employees by department</h2></div><span className="panel-count">{loading ? '…' : `${departments.length} departments`}</span></div>
          {loading ? <p className="muted-message">Loading team statistics…</p> : departmentCounts.length ? (
            <div className="department-list">{departmentCounts.map(({ department, count }, index) => (
              <div className="department-row" key={department}><div className="department-label"><span className={`department-marker marker-${index % 4}`} />{department}<span className="department-number">{count}</span></div><div className="progress-track"><span className={`progress-fill fill-${index % 4}`} style={{ width: `${(count / maxDepartmentCount) * 100}%` }} /></div></div>
            ))}</div>
          ) : <div className="empty-state"><span className="empty-icon">✳</span><strong>No team data yet</strong><span>Add an employee to see department statistics.</span><Link to="/employees/new">Add your first employee →</Link></div>}
        </article>
        <article className="panel insight-panel"><span className="eyebrow">A THOUGHTFUL REMINDER</span><div className="insight-mark">✳</div><h2>Good teams are built on good information.</h2><p>Keep employee details up to date to make your team overview more useful.</p><Link className="text-link" to="/employees">Review employee list <span>→</span></Link><span className="insight-decoration">✳</span></article>
      </div>

      <div className="panel recent-panel"><div className="panel-heading"><div><span className="eyebrow">YOUR PEOPLE</span><h2>Recently added</h2></div><Link className="text-link" to="/employees">View employee list <span>→</span></Link></div>
        {loading ? <p className="muted-message">Loading employees…</p> : employees.length ? <div className="recent-list">{employees.slice(-4).reverse().map((employee) => <div className="recent-person" key={employee.id}><span className="avatar person-avatar">{employee.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</span><div className="person-info"><strong>{employee.name}</strong><span>{employee.email}</span></div><span className="department-pill">{employee.department}</span><span className="person-salary">{currency.format(Number(employee.salary))}</span></div>)}</div> : <p className="muted-message">Employee statistics will appear here when you add your first teammate.</p>}
      </div>
    </section>
  );
}

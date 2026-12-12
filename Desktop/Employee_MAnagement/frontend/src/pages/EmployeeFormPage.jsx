import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createEmployee, getEmployee, getErrorMessage, updateEmployee } from '../api/employees.js';

export default function EmployeeFormPage() {
  const formRef = useRef(null);
  const { id } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(id);
  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!editing) return undefined;
    let active = true;
    getEmployee(id)
      .then((employee) => {
        if (!active || !formRef.current) return;
        formRef.current.elements.name.value = employee.name;
        formRef.current.elements.email.value = employee.email;
        formRef.current.elements.department.value = employee.department;
        formRef.current.elements.salary.value = employee.salary;
      })
      .catch((requestError) => {
        if (active) setError(getErrorMessage(requestError));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [editing, id]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSaving(true);
    const formData = new FormData(formRef.current);
    const employee = {
      name: formData.get('name').trim(),
      email: formData.get('email').trim(),
      department: formData.get('department').trim(),
      salary: Number(formData.get('salary')),
    };

    try {
      if (editing) {
        await updateEmployee(id, employee);
        navigate('/employees', { state: { notice: 'Employee details have been updated.' } });
      } else {
        await createEmployee(employee);
        formRef.current.reset();
        formRef.current.elements.name.focus();
        setError('');
        navigate('/employees', { state: { notice: 'Employee added successfully.' } });
      }
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  }

  return (
    <section>
      <div className="page-heading"><span className="eyebrow">{editing ? 'UPDATE YOUR DIRECTORY' : 'GROW YOUR TEAM'}</span><h1>{editing ? <>A little <span>update.</span></> : <>Make room for <span>someone new.</span></>}</h1><p>{editing ? 'Keep their details current and your team in sync.' : 'Add a teammate to your PeopleDesk directory.'}</p></div>
      <div className="form-layout">
        <form className="panel employee-form" ref={formRef} onSubmit={handleSubmit}>
          <div className="form-heading"><span className="form-icon">✳</span><div><h2>Employee details</h2><p>Fields marked with <span>*</span> are required.</p></div></div>
          {error && <div className="alert alert-error" role="alert"><strong>Couldn’t save employee.</strong> {error}</div>}
          {loading ? <p className="muted-message">Loading employee details…</p> : <>
            <label className="form-field"><span>Full name <b>*</b></span><input name="name" type="text" placeholder="e.g. Alex Morgan" autoComplete="name" required maxLength="120" /></label>
            <label className="form-field"><span>Email address <b>*</b></span><input name="email" type="email" placeholder="alex@company.com" autoComplete="email" required maxLength="254" /></label>
            <div className="form-row">
              <label className="form-field"><span>Department <b>*</b></span><input name="department" type="text" placeholder="e.g. Design" required maxLength="100" /></label>
              <label className="form-field"><span>Annual salary (USD) <b>*</b></span><div className="input-prefix"><span>$</span><input name="salary" type="number" placeholder="65000" min="0" max="9999999999.99" step="0.01" required /></div></label>
            </div>
            <div className="form-actions"><Link className="button button-quiet" to="/employees">Cancel</Link><button className="button button-primary" type="submit" disabled={saving}>{saving ? 'Saving…' : editing ? 'Save changes' : 'Add employee'} <span>→</span></button></div>
          </>}
        </form>
        <aside className="form-aside"><div className="aside-symbol">✳</div><span className="eyebrow">A NOTE ON DETAILS</span><h2>Small details make a stronger team picture.</h2><p>Accurate employee information helps everyone stay connected and gives you a clearer view of your growing team.</p><div className="aside-rule" /><span className="aside-foot"><i /> Only people in your workspace can access this directory.</span></aside>
      </div>
    </section>
  );
}

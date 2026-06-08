import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [busy, setBusy] = useState(false);

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    try {
      setBusy(true);
      await login(form.email, form.password);
      toast.success('Welcome back, Shalini!');
      nav('/admin', { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally { setBusy(false); }
  };

  return (
    <div className="login-wrap">
      <form onSubmit={submit} className="login-card glass contact-form">
        <h2>Admin Login</h2>
        <p>Sign in to manage your portfolio content.</p>
        <label>Email<input type="email" name="email" required value={form.email} onChange={change} placeholder="you@example.com" /></label>
        <label>Password<input type="password" name="password" required value={form.password} onChange={change} placeholder="••••••••" /></label>
        <button type="submit" className="btn btn-primary" disabled={busy} style={{ width: '100%' }}>
          {busy ? 'Signing in…' : 'Sign in →'}
        </button>
      </form>
    </div>
  );
}

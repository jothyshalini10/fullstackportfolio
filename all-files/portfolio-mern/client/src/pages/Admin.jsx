import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';
import { Projects, Certs, Skills, Contact } from '../api/endpoints.js';

const TABS = ['projects', 'certs', 'skills', 'messages'];

export default function Admin() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const [tab, setTab] = useState('projects');

  return (
    <div className="admin-shell">
      <div className="admin-top">
        <div>
          <h2 style={{fontFamily:'var(--font-display)'}}>Admin Dashboard</h2>
          <p style={{color:'var(--text-2)',fontSize:14}}>Signed in as <b>{user?.email}</b></p>
        </div>
        <div className="admin-row-actions">
          <button className="btn btn-ghost btn-sm" onClick={() => nav('/')}>← View site</button>
          <button className="btn btn-danger btn-sm" onClick={() => { logout(); nav('/admin/login'); }}>Logout</button>
        </div>
      </div>

      <div className="admin-tabs">
        {TABS.map(t => (
          <button key={t}
            className={`chip${tab === t ? ' active' : ''}`}
            onClick={() => setTab(t)}>
            {t === 'projects' ? '📁 Projects' :
             t === 'certs'    ? '🏆 Certifications' :
             t === 'skills'   ? '⚡ Skills' :
                                '✉️ Messages'}
          </button>
        ))}
      </div>

      {tab === 'projects' && <ProjectsPanel />}
      {tab === 'certs'    && <CertsPanel />}
      {tab === 'skills'   && <SkillsPanel />}
      {tab === 'messages' && <MessagesPanel />}
    </div>
  );
}

/* ---------- PROJECTS ---------- */
function ProjectsPanel() {
  const [list, setList] = useState([]);
  const [edit, setEdit] = useState(null);
  const load = () => Projects.list().then(setList).catch(e => toast.error(e.message));
  useEffect(() => { load(); }, []);

  const save = async (data) => {
    try {
      const payload = { ...data, techStack: data.techStack.split(',').map(s => s.trim()).filter(Boolean) };
      if (data._id) await Projects.update(data._id, payload);
      else          await Projects.create(payload);
      toast.success('Saved'); setEdit(null); load();
    } catch (e) { toast.error(e.response?.data?.message || 'Save failed'); }
  };
  const remove = async (id) => {
    if (!confirm('Delete this project?')) return;
    try { await Projects.remove(id); toast.success('Deleted'); load(); }
    catch (e) { toast.error('Delete failed'); }
  };

  return (
    <div className="admin-card glass">
      <div className="admin-top">
        <h3>Projects ({list.length})</h3>
        <button className="btn btn-primary btn-sm" onClick={() => setEdit({})}>+ New Project</button>
      </div>
      {edit && <ProjectForm initial={edit} onSave={save} onCancel={() => setEdit(null)} />}
      <table className="admin-table">
        <thead><tr><th>Title</th><th>Stack</th><th>Year</th><th>Featured</th><th></th></tr></thead>
        <tbody>
          {list.map(p => (
            <tr key={p._id}>
              <td><b>{p.title}</b></td>
              <td>{(p.techStack || []).join(', ')}</td>
              <td>{p.year}</td>
              <td>{p.featured ? <span className="badge success">★ Yes</span> : <span className="badge">—</span>}</td>
              <td className="admin-row-actions">
                <button className="btn btn-ghost btn-sm" onClick={() => setEdit({
                  ...p, techStack: (p.techStack || []).join(', ')
                })}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => remove(p._id)}>Del</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProjectForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState({
    title:'', description:'', techStack:'', githubUrl:'', liveUrl:'',
    image:'', emoji:'🚀', featured:false, year:String(new Date().getFullYear()),
    category:'web',
    ...initial,
  });
  const ch = e => setF(s => ({ ...s, [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  return (
    <form className="admin-form" style={{marginBottom:18}} onSubmit={e => { e.preventDefault(); onSave(f); }}>
      <label>Title<input name="title" value={f.title} onChange={ch} required /></label>
      <label>Year<input name="year" value={f.year} onChange={ch} /></label>
      <label className="full">Description<textarea name="description" rows="3" value={f.description} onChange={ch} required /></label>
      <label className="full">Tech stack (comma-separated)<input name="techStack" value={f.techStack} onChange={ch} placeholder="React, JavaScript, CSS" /></label>
      <label>GitHub URL<input name="githubUrl" value={f.githubUrl} onChange={ch} /></label>
      <label>Live URL<input name="liveUrl" value={f.liveUrl} onChange={ch} /></label>
      <label>Image URL<input name="image" value={f.image} onChange={ch} placeholder="https://…" /></label>
      <label>Emoji (fallback)<input name="emoji" value={f.emoji} onChange={ch} /></label>
      <label>Category
        <select name="category" value={f.category} onChange={ch}>
          <option>web</option><option>mobile</option><option>ai</option><option>other</option>
        </select>
      </label>
      <label style={{flexDirection:'row',alignItems:'center',gap:8}}>
        <input type="checkbox" name="featured" checked={!!f.featured} onChange={ch} /> Featured
      </label>
      <div className="full admin-row-actions" style={{justifyContent:'flex-end'}}>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn-primary btn-sm">Save</button>
      </div>
    </form>
  );
}

/* ---------- CERTS ---------- */
function CertsPanel() {
  const [list, setList] = useState([]);
  const [edit, setEdit] = useState(null);
  const load = () => Certs.list().then(setList).catch(()=>{});
  useEffect(() => { load(); }, []);
  const save = async (d) => {
    try {
      if (d._id) await Certs.update(d._id, d); else await Certs.create(d);
      toast.success('Saved'); setEdit(null); load();
    } catch (e) { toast.error(e.response?.data?.message || 'Save failed'); }
  };
  const remove = async (id) => { if (!confirm('Delete?')) return; await Certs.remove(id); load(); };
  return (
    <div className="admin-card glass">
      <div className="admin-top">
        <h3>Certifications ({list.length})</h3>
        <button className="btn btn-primary btn-sm" onClick={() => setEdit({})}>+ New</button>
      </div>
      {edit && (
        <form className="admin-form" style={{marginBottom:18}} onSubmit={e => { e.preventDefault(); save(edit); }}>
          <label>Title<input value={edit.title || ''} onChange={e => setEdit({...edit, title:e.target.value})} required /></label>
          <label>Issuer<input value={edit.issuer || ''} onChange={e => setEdit({...edit, issuer:e.target.value})} required /></label>
          <label>Year<input value={edit.year || ''} onChange={e => setEdit({...edit, year:e.target.value})} /></label>
          <label>Badge emoji<input value={edit.badge || '🏆'} onChange={e => setEdit({...edit, badge:e.target.value})} /></label>
          <label className="full">URL<input value={edit.url || ''} onChange={e => setEdit({...edit, url:e.target.value})} /></label>
          <div className="full admin-row-actions" style={{justifyContent:'flex-end'}}>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEdit(null)}>Cancel</button>
            <button type="submit"   className="btn btn-primary btn-sm">Save</button>
          </div>
        </form>
      )}
      <table className="admin-table">
        <thead><tr><th>Title</th><th>Issuer</th><th>Year</th><th></th></tr></thead>
        <tbody>
          {list.map(c => (
            <tr key={c._id}>
              <td><b>{c.badge} {c.title}</b></td>
              <td>{c.issuer}</td>
              <td>{c.year}</td>
              <td className="admin-row-actions">
                <button className="btn btn-ghost btn-sm" onClick={() => setEdit(c)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => remove(c._id)}>Del</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- SKILLS ---------- */
function SkillsPanel() {
  const [list, setList] = useState([]);
  const [edit, setEdit] = useState(null);
  const load = () => Skills.list().then(setList).catch(()=>{});
  useEffect(() => { load(); }, []);
  const save = async (d) => {
    try {
      if (d._id) await Skills.update(d._id, d); else await Skills.create(d);
      toast.success('Saved'); setEdit(null); load();
    } catch (e) { toast.error(e.response?.data?.message || 'Save failed'); }
  };
  const remove = async (id) => { if (!confirm('Delete?')) return; await Skills.remove(id); load(); };
  return (
    <div className="admin-card glass">
      <div className="admin-top">
        <h3>Skills ({list.length})</h3>
        <button className="btn btn-primary btn-sm" onClick={() => setEdit({ name:'', category:'web', level:70 })}>+ New</button>
      </div>
      {edit && (
        <form className="admin-form" style={{marginBottom:18}} onSubmit={e => { e.preventDefault(); save(edit); }}>
          <label>Name<input value={edit.name || ''} onChange={e => setEdit({...edit, name:e.target.value})} required /></label>
          <label>Category
            <select value={edit.category || 'web'} onChange={e => setEdit({...edit, category:e.target.value})}>
              <option value="language">Language</option>
              <option value="web">Web</option>
              <option value="tool">Tool</option>
              <option value="soft">Soft Skill</option>
            </select>
          </label>
          <label>Level (0–100)<input type="number" min="0" max="100" value={edit.level ?? 70} onChange={e => setEdit({...edit, level: Number(e.target.value)})} /></label>
          <div className="full admin-row-actions" style={{justifyContent:'flex-end'}}>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEdit(null)}>Cancel</button>
            <button type="submit"   className="btn btn-primary btn-sm">Save</button>
          </div>
        </form>
      )}
      <table className="admin-table">
        <thead><tr><th>Name</th><th>Category</th><th>Level</th><th></th></tr></thead>
        <tbody>
          {list.map(s => (
            <tr key={s._id}>
              <td><b>{s.name}</b></td>
              <td><span className="badge">{s.category}</span></td>
              <td>{s.level}%</td>
              <td className="admin-row-actions">
                <button className="btn btn-ghost btn-sm" onClick={() => setEdit(s)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => remove(s._id)}>Del</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- MESSAGES ---------- */
function MessagesPanel() {
  const [list, setList] = useState([]);
  const load = () => Contact.list().then(setList).catch(()=>{});
  useEffect(() => { load(); }, []);
  const markRead = async (id) => { await Contact.markRead(id); load(); };
  const remove = async (id) => { if (!confirm('Delete?')) return; await Contact.remove(id); load(); };
  return (
    <div className="admin-card glass">
      <h3>Inbox ({list.length})</h3>
      <table className="admin-table" style={{marginTop:14}}>
        <thead><tr><th>From</th><th>Subject</th><th>Message</th><th>When</th><th></th></tr></thead>
        <tbody>
          {list.map(m => (
            <tr key={m._id} style={{ opacity: m.read ? .65 : 1 }}>
              <td><b>{m.name}</b><br/><small>{m.email}</small></td>
              <td>{m.subject || '—'}</td>
              <td style={{maxWidth:380}}>{m.message}</td>
              <td><small>{new Date(m.createdAt).toLocaleString()}</small></td>
              <td className="admin-row-actions">
                {!m.read && <button className="btn btn-ghost btn-sm" onClick={() => markRead(m._id)}>✓ Read</button>}
                <button className="btn btn-danger btn-sm" onClick={() => remove(m._id)}>Del</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

import { useState } from 'react';
import Nav from '../../components/Nav';
import NoteCard from '../../components/NoteCard';
import useSWR from 'swr';
const fetcher = (url) => fetch(url).then(r=>r.json());
export default function NotesPage(){
  const {data, error, mutate} = useSWR('/api/notes', fetcher);
  const [form, setForm] = useState({title:'', description:'', isActive:true, color:'#0b84ff', _id:null});
  if (error) return <div className='container'><Nav /><div className='card'>Failed to load</div></div>;
  if (!data) return <div className='container'><Nav /><div className='card'>Loading...</div></div>;
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { title: form.title, description: form.description, isActive: form.isActive, color: form.color };
    if (form._id){
      await fetch(`/api/notes/${form._id}`, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
    } else {
      await fetch('/api/notes', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
    }
    setForm({title:'', description:'', isActive:true, color:'#0b84ff', _id:null});
    mutate();
  };
  const edit = (note) => { setForm({...note}); window.scrollTo({top:0, behavior:'smooth'}); };
  const del = async (id) => { if (!confirm('Delete this note?')) return; await fetch(`/api/notes/${id}`, { method:'DELETE' }); mutate(); };
  return (
    <div className="container">
      <h1>Notes</h1>
      <Nav />
      <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
        <div style={{flex:'1 1 320px'}}>
          <div className="card">
            <h3 style={{marginTop:0}}>{form._id ? 'Edit Note' : 'Add Note'}</h3>
            <form onSubmit={handleSubmit}>
              <label>Title</label>
              <input className="input" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} required />
              <label>Description</label>
              <textarea className="input" rows="4" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
              <label>Color (hex)</label>
              <input className="input" value={form.color} onChange={e=>setForm({...form, color:e.target.value})}/>
              <label style={{display:'block',marginTop:8}}>
                <input type="checkbox" checked={form.isActive} onChange={e=>setForm({...form, isActive:e.target.checked})}/> Active
              </label>
              <div style={{marginTop:8}}>
                <button className="button" type="submit">{form._id ? 'Update' : 'Add'}</button>
              </div>
            </form>
          </div>
        </div>
        <div style={{flex:'2 1 520px'}}>
          <div className="card">
            <h3 style={{marginTop:0}}>All Notes</h3>
            <div className="card-grid">
              {data.map(n=>(
                <NoteCard key={n._id} note={n} onEdit={edit} onDelete={del} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="footer">Created for Aisha — replace content as you like</div>
    </div>
  )
}

export default function NoteCard({note, onEdit, onDelete}){
  return (
    <div className="card" style={{background: note.color || 'var(--card)'}}>
      <h3 style={{margin:0}}>{note.title}</h3>
      <p className="small" style={{marginTop:8}}>{note.description}</p>
      <div className="small" style={{marginTop:6}}>Active: {note.isActive ? 'Yes' : 'No'}</div>
      <div className="note-actions">
        <button className="button" onClick={()=>onEdit(note)}>Edit</button>
        <button className="button ghost" onClick={()=>onDelete(note._id)}>Delete</button>
      </div>
    </div>
  )
}

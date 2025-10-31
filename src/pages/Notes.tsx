import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotes } from '../context/NoteContext';

export default function Notes() {
  const navigate = useNavigate();
  const { notes, addNote, deleteNote, changePriority } = useNotes();
  const [noteText, setNoteText] = useState('');
  const [priority, setPriority] = useState<'important' | 'normal' | 'delayed'>('normal');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (noteText.trim()) {
      addNote(noteText.trim(), priority);
      setNoteText('');
      setPriority('normal');
    }
  };

  const importantNotes = notes.filter(n => n.priority === 'important');
  const normalNotes = notes.filter(n => n.priority === 'normal');
  const delayedNotes = notes.filter(n => n.priority === 'delayed');

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <nav style={{ backgroundColor: 'white', borderBottom: '1px solid #ddd', padding: '20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <button
            onClick={() => navigate('/dashboard')}
            style={{ padding: '8px 16px', backgroundColor: '#1890ff', color: 'white', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}
          >
            Back
          </button>
        </div>
      </nav>

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '30px' }}>Notes</h1>

        <form onSubmit={handleSubmit} style={{ backgroundColor: 'white', border: '1px solid #ddd', padding: '20px', marginBottom: '30px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <input
            type="text"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Enter note..."
            style={{ flex: 1, minWidth: '200px', padding: '10px', border: '1px solid #ddd', fontSize: '14px' }}
            required
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as 'important' | 'normal' | 'delayed')}
            style={{ padding: '10px', border: '1px solid #ddd', fontSize: '14px' }}
          >
            <option value="important">Important</option>
            <option value="normal">Normal</option>
            <option value="delayed">Delayed</option>
          </select>
          <button
            type="submit"
            style={{ padding: '10px 20px', backgroundColor: '#52c41a', color: 'white', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}
          >
            Add Note
          </button>
        </form>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px', color: '#f5222d' }}>
              Important ({importantNotes.length})
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {importantNotes.length === 0 ? (
                <p style={{ color: '#999', fontSize: '14px' }}>No important notes</p>
              ) : (
                importantNotes.map((note) => (
                  <div key={note.id} style={{ backgroundColor: '#fff7f6', border: '1px solid #ffccc7', padding: '12px' }}>
                    <p style={{ fontSize: '14px', color: '#333', marginBottom: '8px' }}>{note.text}</p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <select
                        value={note.priority}
                        onChange={(e) => changePriority(note.id, e.target.value as 'important' | 'normal' | 'delayed')}
                        style={{ flex: 1, padding: '6px', fontSize: '12px', border: '1px solid #ddd' }}
                      >
                        <option value="important">Important</option>
                        <option value="normal">Normal</option>
                        <option value="delayed">Delayed</option>
                      </select>
                      <button
                        onClick={() => deleteNote(note.id)}
                        style={{ padding: '6px 12px', backgroundColor: '#ff7875', color: 'white', border: 'none', cursor: 'pointer', fontSize: '12px' }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px', color: '#1890ff' }}>
              Normal ({normalNotes.length})
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {normalNotes.length === 0 ? (
                <p style={{ color: '#999', fontSize: '14px' }}>No normal notes</p>
              ) : (
                normalNotes.map((note) => (
                  <div key={note.id} style={{ backgroundColor: '#e6f7ff', border: '1px solid #91d5ff', padding: '12px' }}>
                    <p style={{ fontSize: '14px', color: '#333', marginBottom: '8px' }}>{note.text}</p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <select
                        value={note.priority}
                        onChange={(e) => changePriority(note.id, e.target.value as 'important' | 'normal' | 'delayed')}
                        style={{ flex: 1, padding: '6px', fontSize: '12px', border: '1px solid #ddd' }}
                      >
                        <option value="important">Important</option>
                        <option value="normal">Normal</option>
                        <option value="delayed">Delayed</option>
                      </select>
                      <button
                        onClick={() => deleteNote(note.id)}
                        style={{ padding: '6px 12px', backgroundColor: '#ff7875', color: 'white', border: 'none', cursor: 'pointer', fontSize: '12px' }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px', color: '#faad14' }}>
              Delayed ({delayedNotes.length})
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {delayedNotes.length === 0 ? (
                <p style={{ color: '#999', fontSize: '14px' }}>No delayed notes</p>
              ) : (
                delayedNotes.map((note) => (
                  <div key={note.id} style={{ backgroundColor: '#fffbe6', border: '1px solid #ffe58f', padding: '12px' }}>
                    <p style={{ fontSize: '14px', color: '#333', marginBottom: '8px' }}>{note.text}</p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <select
                        value={note.priority}
                        onChange={(e) => changePriority(note.id, e.target.value as 'important' | 'normal' | 'delayed')}
                        style={{ flex: 1, padding: '6px', fontSize: '12px', border: '1px solid #ddd' }}
                      >
                        <option value="important">Important</option>
                        <option value="normal">Normal</option>
                        <option value="delayed">Delayed</option>
                      </select>
                      <button
                        onClick={() => deleteNote(note.id)}
                        style={{ padding: '6px 12px', backgroundColor: '#ff7875', color: 'white', border: 'none', cursor: 'pointer', fontSize: '12px' }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

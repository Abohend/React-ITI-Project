import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Note } from '../types';

interface NoteContextType {
  notes: Note[];
  addNote: (text: string, priority: 'important' | 'normal' | 'delayed') => void;
  deleteNote: (id: string) => void;
  changePriority: (id: string, newPriority: 'important' | 'normal' | 'delayed') => void;
}

const NoteContext = createContext<NoteContextType | undefined>(undefined);

export function NoteProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<Note[]>(() => {
    const stored = localStorage.getItem('notes');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = (text: string, priority: 'important' | 'normal' | 'delayed') => {
    const newNote: Note = {
      id: Date.now().toString() + Math.random().toString(36),
      text,
      priority,
      createdAt: Date.now()
    };
    setNotes(prev => [...prev, newNote]);
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(note => note.id !== id));
  };

  const changePriority = (id: string, newPriority: 'important' | 'normal' | 'delayed') => {
    setNotes(prev => prev.map(note =>
      note.id === id ? { ...note, priority: newPriority } : note
    ));
  };

  return (
    <NoteContext.Provider value={{ notes, addNote, deleteNote, changePriority }}>
      {children}
    </NoteContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NoteContext);
  if (context === undefined) {
    throw new Error('useNotes must be used within a NoteProvider');
  }
  return context;
}

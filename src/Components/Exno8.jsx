
import React, { useState, useRef } from "react";
function withLogger(WrappedComponent) {
  return function EnhancedComponent(props) {
    const logAction = (message) => {
      console.log(`[LOG]: ${message}`);
    };
    return <WrappedComponent {...props} logAction={logAction} />;
  };
}

function NotesApp({ logAction }) {
  const [notes, setNotes] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const noteInputRef = useRef();


  const handleAddNote = () => {
    const newNote = noteInputRef.current.value.trim();
    if (!newNote) return;

    if (editIndex !== null) {
      const updatedNotes = [...notes];
      updatedNotes[editIndex] = newNote;
      setNotes(updatedNotes);
      logAction(`Note updated at index ${editIndex}: ${newNote}`);
    } else {
      setNotes([...notes, newNote]);
      logAction(`Note added: ${newNote}`);
    }

    noteInputRef.current.value = "";
    noteInputRef.current.focus();
    setEditIndex(null);
  };
  const handleEditNote = (index) => {
    noteInputRef.current.value = notes[index];
    noteInputRef.current.focus();
    setEditIndex(index);
    logAction(`Editing note at index ${index}`);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2> Note Taking App </h2>

      <input ref={noteInputRef} type="text"   placeholder="Enter Note..."
        style={{ padding: "8px", marginRight: "20px" }}
      /><br/><br/><br/>
      <button onClick={handleAddNote} style={{ padding: "8px 12px" }}>
        {editIndex !== null ? "Update Note" : "Add Note"}
      </button>

      <ul style={{ marginTop: "50px"
        
       }}>
        {notes.map((note, idx) => (
          <li key={idx}>
            {note}{" "}
            <button onClick={() => handleEditNote(idx)}>Edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const NoteApp = withLogger(NotesApp);

export default NoteApp;

import { useState, useEffect } from "react";
import Navbar from "./Components/NavBar.jsx";
import CreateNote from "./Components/CreateNote.jsx";
import NotesList from "./Components/NoteList.jsx";
import "./App.css";

export default function App() {
  const [notes, setNotes] = useState(
    JSON.parse(localStorage.getItem("notes")) || []
  );

  const [editIndex, setEditIndex] = useState(null);
  const [descInput, setDescInput] = useState("");
  const [search, setSearch] = useState("");

  // SAVE TO LOCALSTORAGE
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // ADD / UPDATE NOTE
  const handleAdd = () => {
    if (descInput.trim() === "") return alert("Please enter a note");

    if (editIndex === null) {
      setNotes([...notes, { desc: descInput }]);
    } else {
      const updated = [...notes];
      updated[editIndex] = { desc: descInput };
      setNotes(updated);
      setEditIndex(null);
    }

    setDescInput("");
  };

  // CANCEL EDIT
  const handleCancel = () => {
    setDescInput("");
    setEditIndex(null);
  };

  // DELETE NOTE
  const deleteNote = (index) => {
    const updated = notes.filter((_, i) => i !== index);
    setNotes(updated);
  };

  // EDIT NOTE
  const editNote = (index) => {
    setDescInput(notes[index].desc);
    setEditIndex(index);
  };

  // FILTERED NOTES
  const filteredNotes = notes.filter((note) =>
    note.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar search={search} setSearch={setSearch} />

      <div className="container">
        <CreateNote
          descInput={descInput}
          setDescInput={setDescInput}
          handleAdd={handleAdd}
          handleCancel={handleCancel}
          isEditing={editIndex !== null}
        />

        <h2 className="note-title">Notes List</h2>

        <NotesList
          notes={filteredNotes}
          deleteNote={deleteNote}
          editNote={editNote}
        />
      </div>
    </div>
  );
}
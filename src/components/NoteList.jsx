import NoteItem from "./NoteItem";

export default function NotesList({ notes, deleteNote, editNote }) {
  return (
    <> 
    <div className="notes">
      {notes.map((note, index) => (
        <NoteItem
          key={index}
          note={note}
          index={index}
          deleteNote={deleteNote}
          editNote={editNote}
        />
      ))}
    </div>
    </>
  );
}
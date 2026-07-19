export default function NoteItem({ note, index, deleteNote, editNote }) {
  return (
    <> 
    <div className="note">
      <p className="note-number">Note {index + 1}:</p>
      <p className="note-text">{note.desc}</p>

      <div className="btns">
        <button
          className="edit"
          onClick={() => editNote(index)}
        >
          Edit
        </button>

        <button
          className="delete"
          onClick={() => deleteNote(index)}
        >
          Delete
        </button>
      </div>
    </div>
    </> 
  );
}
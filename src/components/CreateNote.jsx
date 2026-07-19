export default function CreateNote({
  descInput,
  setDescInput,
  handleAdd,
  handleCancel,
  isEditing,
}) {
  return (
    <> 
    <div className="create-box">
      <h3>{isEditing ? "Edit Note" : "Create New Note"}</h3>

      <textarea
        placeholder="Write your note..."
        value={descInput}
        onChange={(e) => setDescInput(e.target.value)}
      />

      <div className="buttons">
        <button id="addBtn" onClick={handleAdd}>
          {isEditing ? "Update Note" : "Add Note"}
        </button>

        <button id="cancelBtn" onClick={handleCancel}>
          Cancel
        </button>
      </div>
    </div>
    </>
  );
}
export default function Navbar({ search, setSearch }) {
  return (
    <> 
    <div className="navbar">
      <h2>Simple Notes</h2>

      <input
        type="text"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
    </>
  );
}
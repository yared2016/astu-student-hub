function SearchBar({ search, setSearch }) {
  return (
    <div className="search-wrapper">
      <span className="search-icon">⌕</span>

      <input
        type="text"
        placeholder="Search by student name or course..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {search && <button onClick={() => setSearch("")}>✕</button>}
    </div>
  );
}

export default SearchBar;

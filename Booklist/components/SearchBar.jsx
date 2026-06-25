const SearchBar = ({ search, setSearch }) => {
  return (
    <div style={{ textAlign: "center", margin: "20px" }}>
      <input
        type="text"
        placeholder="Search Books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "300px",
          padding: "10px",
          borderRadius: "5px",
          border: "1px solid gray",
        }}
      />
    </div>
  );
};

export default SearchBar;
function SearchFilter({
  categories,
  category,
  categorySelected,
  setCategorySelected,
  searchTerm,
  setSearchTerm,
  navigate,
}) {
  // Handles category select change, updates parent state and navigates to corresponding URL
  const handleCategoryChange = (event) => {
    const selected = event.target.value;
    setCategorySelected(selected);
    navigate(selected ? `/books/${selected}` : "/books");
  };

  return (
    <section className="filter-search-container">
      <div className="search-input-wrapper">
        <input
          type="search"
          placeholder="Search title, author, or category"
          value={searchTerm || ""}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search books"
        />
      </div>

      <div className="category-filter">
        <label htmlFor="category-filter-select">Category Filter:</label>
        <select
          id="category-filter-select"
          value={categorySelected || category || ""}
          onChange={handleCategoryChange}
        >
          <option value="">All Categories</option>
          {categories.map((cat, idx) => (
            <option key={idx} value={cat.toLowerCase()}>
              {cat}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}

export default SearchFilter;

import { useState } from "react";

function CategoryForm({ onCategoryChange }) {
  const [selected, setSelected] = useState("general");

  const categories = [
    "general",
    "world",
    "nation",
    "business",
    "technology",
    "entertainment",
    "sports",
    "science",
    "health",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onCategoryChange(selected);
  };

  return (
    <form className="category-form" onSubmit={handleSubmit}>
      <label className="category-label">Choose a category:</label>
      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        className="category-select"
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </option>
        ))}
      </select>
      <button type="submit" className="category-button">
        Get News
      </button>
    </form>
  );
}

export default CategoryForm;

const CategoryNav = ({ activeCategory, onSelectCategory }) => {
  return (
    <div className="category-nav">
      {CATEGORIES.map(category => (
        <button
          key={category}
          className={`category-tab ${activeCategory === category ? 'active' : ''}`}
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

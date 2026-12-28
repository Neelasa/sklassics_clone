import './FilterBar.css'

export function FilterBar({
  categories,
  activeCategory,
  onSelectCategory,
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search...',
}) {
  return (
    <div className="filter-bar">
      <div className="filter-bar__tabs" role="tablist" aria-label="Filter items">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat}
            className={`filter-bar__tab ${
              activeCategory === cat ? 'filter-bar__tab--active' : ''
            }`}
            onClick={() => onSelectCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {onSearchChange && (
        <div className="filter-bar__search-wrap">
          <input
            type="search"
            className="filter-bar__search"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
          />
        </div>
      )}
    </div>
  )
}

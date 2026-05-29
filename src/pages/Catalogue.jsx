import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import BookCard from '../components/common/BookCard';
import { books, categories, authors, searchBooks, getBooksByCategory, getBooksByAuthor } from '../data/booksData';
import './Catalogue.css';

const Catalogue = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredBooks, setFilteredBooks] = useState(books);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedAuthor, setSelectedAuthor] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [priceRange, setPriceRange] = useState([0, 100]);

  useEffect(() => {
    let result = [...books];

    // Apply search
    if (searchQuery) {
      result = searchBooks(searchQuery);
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      result = result.filter(book => book.category === selectedCategory);
    }

    // Apply author filter
    if (selectedAuthor !== 'all') {
      result = result.filter(book => book.author === selectedAuthor);
    }

    // Apply price range filter
    result = result.filter(book => book.price >= priceRange[0] && book.price <= priceRange[1]);

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'trending':
        result = result.filter(book => book.trending);
        break;
      case 'ai-recommended':
        result = result.filter(book => book.aiRecommended);
        break;
      default:
        result = result.filter(book => book.featured).concat(result.filter(book => !book.featured));
    }

    setFilteredBooks(result);
  }, [selectedCategory, selectedAuthor, sortBy, searchQuery, priceRange]);

  useEffect(() => {
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    
    if (category) setSelectedCategory(category);
    if (search) setSearchQuery(search);
  }, [searchParams]);

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    if (categoryId !== 'all') {
      setSearchParams({ category: categoryId });
    } else {
      setSearchParams({});
    }
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedAuthor('all');
    setSortBy('featured');
    setSearchQuery('');
    setPriceRange([0, 100]);
    setSearchParams({});
  };

  return (
    <div className="catalogue-page">
      <div className="container">
        {/* Page Header */}
        <div className="catalogue-header">
          <div>
            <h1 className="catalogue-title">Book Catalogue</h1>
            <p className="catalogue-subtitle">
              Explore our collection of {books.length} premium books on AI, ML, and Technology
            </p>
          </div>
          {(selectedCategory !== 'all' || selectedAuthor !== 'all' || searchQuery) && (
            <button onClick={clearFilters} className="clear-filters-btn">
              Clear All Filters
            </button>
          )}
        </div>

        {/* Search Results Info */}
        {searchQuery && (
          <div className="search-results-info">
            <span className="search-icon">🔍</span>
            <span>
              Showing {filteredBooks.length} results for "<strong>{searchQuery}</strong>"
            </span>
          </div>
        )}

        <div className="catalogue-content">
          {/* Sidebar Filters */}
          <aside className="catalogue-sidebar">
            <div className="filter-section">
              <h3 className="filter-title">Filters</h3>

              {/* Category Filter */}
              <div className="filter-group">
                <h4 className="filter-group-title">Category</h4>
                <div className="filter-options">
                  <label className="filter-option">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === 'all'}
                      onChange={() => handleCategoryChange('all')}
                    />
                    <span>All Categories</span>
                    <span className="filter-count">{books.length}</span>
                  </label>
                  {categories.map(category => (
                    <label key={category.id} className="filter-option">
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === category.id}
                        onChange={() => handleCategoryChange(category.id)}
                      />
                      <span>
                        <span className="category-icon-small">{category.icon}</span>
                        {category.name}
                      </span>
                      <span className="filter-count">
                        {getBooksByCategory(category.id).length}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Author Filter */}
              <div className="filter-group">
                <h4 className="filter-group-title">Author</h4>
                <div className="filter-options">
                  <label className="filter-option">
                    <input
                      type="radio"
                      name="author"
                      checked={selectedAuthor === 'all'}
                      onChange={() => setSelectedAuthor('all')}
                    />
                    <span>All Authors</span>
                  </label>
                  {authors.slice(0, 10).map(author => (
                    <label key={author} className="filter-option">
                      <input
                        type="radio"
                        name="author"
                        checked={selectedAuthor === author}
                        onChange={() => setSelectedAuthor(author)}
                      />
                      <span>{author}</span>
                      <span className="filter-count">
                        {getBooksByAuthor(author).length}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="filter-group">
                <h4 className="filter-group-title">Price Range</h4>
                <div className="price-range-inputs">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                    className="price-input"
                  />
                  <span>to</span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="price-input"
                  />
                </div>
                <div className="price-range-display">
                  ${priceRange[0]} - ${priceRange[1]}
                </div>
              </div>

              {/* Special Filters */}
              <div className="filter-group">
                <h4 className="filter-group-title">Special</h4>
                <div className="filter-options">
                  <button
                    className={`special-filter-btn ${sortBy === 'ai-recommended' ? 'active' : ''}`}
                    onClick={() => setSortBy('ai-recommended')}
                  >
                    ✨ AI Recommended
                  </button>
                  <button
                    className={`special-filter-btn ${sortBy === 'trending' ? 'active' : ''}`}
                    onClick={() => setSortBy('trending')}
                  >
                    🔥 Trending
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="catalogue-main">
            {/* Toolbar */}
            <div className="catalogue-toolbar">
              <div className="results-count">
                {filteredBooks.length} {filteredBooks.length === 1 ? 'book' : 'books'} found
              </div>
              <div className="sort-controls">
                <label htmlFor="sort-select" className="sort-label">Sort by:</label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="trending">Trending</option>
                  <option value="ai-recommended">AI Recommended</option>
                </select>
              </div>
            </div>

            {/* Books Grid */}
            {filteredBooks.length > 0 ? (
              <div className="catalogue-grid">
                {filteredBooks.map(book => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">📚</div>
                <h3 className="empty-title">No books found</h3>
                <p className="empty-description">
                  Try adjusting your filters or search query
                </p>
                <button onClick={clearFilters} className="btn btn-primary">
                  Clear Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Catalogue;

// Made with Bob

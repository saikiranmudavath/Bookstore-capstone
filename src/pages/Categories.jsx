import React from 'react';
import { useNavigate } from 'react-router-dom';
import { categories, getBooksByCategory } from '../data/booksData';
import './Categories.css';

const Categories = () => {
  const navigate = useNavigate();

  return (
    <div className="categories-page">
      <div className="container">
        <div className="categories-header">
          <h1 className="categories-title">Browse by Category</h1>
          <p className="categories-subtitle">
            Explore our comprehensive collection of books across multiple technology domains
          </p>
        </div>

        <div className="categories-grid">
          {categories.map(category => {
            const bookCount = getBooksByCategory(category.id).length;
            return (
              <div
                key={category.id}
                className="category-card-large"
                onClick={() => navigate(`/catalogue?category=${category.id}`)}
              >
                <div className="category-icon-large">{category.icon}</div>
                <h2 className="category-name-large">{category.name}</h2>
                <p className="category-count">{bookCount} books available</p>
                <div className="category-arrow-large">→</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Categories;

// Made with Bob

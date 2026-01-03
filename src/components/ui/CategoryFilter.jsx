import { useState } from 'react';
import { FaPizzaSlice, FaHamburger, FaCoffee, FaIceCream, FaFish, FaLeaf } from 'react-icons/fa';

const CategoryFilter = ({ onCategorySelect }) => {
  const categories = [
    { id: 1, name: 'Pizza', icon: <FaPizzaSlice />, color: 'text-danger' },
    { id: 2, name: 'Burgers', icon: <FaHamburger />, color: 'text-warning' },
    { id: 3, name: 'Sushi', icon: <FaFish />, color: 'text-primary' },
    { id: 4, name: 'Healthy', icon: <FaLeaf />, color: 'text-success' },
    { id: 5, name: 'Desserts', icon: <FaIceCream />, color: 'text-info' },
    { id: 6, name: 'Drinks', icon: <FaCoffee />, color: 'text-secondary' },
    { id: 7, name: 'Italian', icon: '🍝', color: 'text-danger' },
    { id: 8, name: 'Asian', icon: '🥢', color: 'text-warning' },
  ];

  const [activeCategory, setActiveCategory] = useState(1);

  const handleClick = (categoryId) => {
    setActiveCategory(categoryId);
    onCategorySelect(categoryId);
  };

  return (
    <div className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">Browse by Category</h3>
        <button className="btn btn-link text-decoration-none">
          View All Categories →
        </button>
      </div>
      
      <div className="row g-3">
        {categories.map((category) => (
          <div key={category.id} className="col-6 col-sm-4 col-md-3 col-lg">
            <button
              className={`btn btn-hover w-100 h-100 p-3 border-0 rounded-4 d-flex flex-column align-items-center justify-content-center ${
                activeCategory === category.id 
                  ? 'gradient-bg text-white shadow' 
                  : 'bg-light'
              }`}
              onClick={() => handleClick(category.id)}
              style={{ transition: 'all 0.3s ease' }}
            >
              <span className={`display-6 mb-2 ${activeCategory === category.id ? 'text-white' : category.color}`}>
                {category.icon}
              </span>
              <span className={`fw-medium ${activeCategory === category.id ? 'text-white' : 'text-dark'}`}>
                {category.name}
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
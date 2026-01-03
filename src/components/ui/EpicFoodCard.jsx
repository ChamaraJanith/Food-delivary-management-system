import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaHeart, FaFire, FaBolt, FaLeaf, FaPlus } from 'react-icons/fa';
import { toast } from 'react-hot-toast';

const EpicFoodCard = ({ food, index }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = () => {
    toast.success(`Added ${food.name} to cart!`, {
      icon: '🛒',
      style: {
        background: '#212529',
        color: '#fff',
        border: '1px solid #ff6b35',
      },
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      Italian: 'from-red-500 to-orange-500',
      American: 'from-blue-500 to-purple-500',
      Japanese: 'from-pink-500 to-rose-500',
      Healthy: 'from-green-500 to-emerald-500',
      Spicy: 'from-red-600 to-yellow-500',
    };
    return colors[category] || 'from-gray-500 to-gray-700';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="position-relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="card border-0 overflow-hidden card-3d">
        {/* Food Image with Gradient Overlay */}
        <div className="position-relative overflow-hidden" style={{ height: '250px' }}>
          <img
            src={food.image}
            alt={food.name}
            className="w-100 h-100 object-fit-cover"
            style={{
              transform: isHovered ? 'scale(1.1)' : 'scale(1)',
              transition: 'transform 0.5s ease',
            }}
          />
          
          {/* Gradient Overlay */}
          <div className={`position-absolute top-0 start-0 w-100 h-100 bg-gradient-to-br ${getCategoryColor(food.category)} opacity-20`} />
          
          {/* Top Badges */}
          <div className="position-absolute top-0 start-0 d-flex flex-column m-3">
            {food.isPopular && (
              <motion.div
                initial={{ x: -50 }}
                animate={{ x: 0 }}
                className="badge bg-danger px-3 py-2 mb-2 d-flex align-items-center gap-1"
              >
                <FaFire /> Trending
              </motion.div>
            )}
            {food.discount && (
              <motion.div
                initial={{ x: -50 }}
                animate={{ x: 0 }}
                transition={{ delay: 0.1 }}
                className="badge bg-success px-3 py-2"
              >
                -{food.discount}%
              </motion.div>
            )}
          </div>
          
          {/* Favorite Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsFavorite(!isFavorite)}
            className={`position-absolute top-0 end-0 m-3 rounded-circle border-0 d-flex align-items-center justify-content-center ${
              isFavorite ? 'bg-danger' : 'bg-white'
            }`}
            style={{ width: '45px', height: '45px' }}
          >
            <FaHeart className={isFavorite ? 'text-white' : 'text-danger'} />
          </motion.button>
          
          {/* Quick Info */}
          <div className="position-absolute bottom-0 start-0 w-100 p-3 text-white d-flex justify-content-between align-items-end">
            <div>
              <span className="badge bg-dark bg-opacity-75 mb-2">
                {food.category}
              </span>
              <h5 className="mb-0 fw-bold">{food.name}</h5>
            </div>
            <div className="d-flex align-items-center gap-2">
              <FaStar className="text-warning" />
              <span className="fw-bold">{food.rating}</span>
            </div>
          </div>
        </div>
        
        {/* Card Body */}
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <div className="d-flex align-items-center gap-3 mb-2">
                <span className="d-flex align-items-center gap-1 text-muted small">
                  <FaBolt className="text-warning" />
                  {food.prepTime} min
                </span>
                <span className="d-flex align-items-center gap-1 text-muted small">
                  <FaLeaf className="text-success" />
                  {food.calories} cal
                </span>
              </div>
              <p className="text-muted small mb-0">{food.description}</p>
            </div>
          </div>
          
          {/* Price & Add to Cart */}
          <div className="d-flex justify-content-between align-items-center">
            <div>
              {food.originalPrice ? (
                <>
                  <h4 className="text-warning fw-bold mb-0">
                    ${food.price.toFixed(2)}
                  </h4>
                  <small className="text-muted text-decoration-line-through">
                    ${food.originalPrice.toFixed(2)}
                  </small>
                </>
              ) : (
                <h4 className="text-warning fw-bold mb-0">
                  ${food.price.toFixed(2)}
                </h4>
              )}
            </div>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleAddToCart}
              className="btn btn-neon rounded-pill px-4 d-flex align-items-center gap-2"
            >
              <FaPlus />
              <span>Add to Cart</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EpicFoodCard;
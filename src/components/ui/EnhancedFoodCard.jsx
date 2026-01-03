import { Card, Button, Badge, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { FaStar, FaPlus, FaHeart, FaFire, FaLeaf, FaBolt } from 'react-icons/fa';
import { useState } from 'react';

const EnhancedFoodCard = ({ food }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const getCategoryIcon = (category) => {
    switch(category.toLowerCase()) {
      case 'healthy': return <FaLeaf className="text-success" />;
      case 'spicy': return <FaFire className="text-danger" />;
      case 'fast': return <FaBolt className="text-warning" />;
      default: return null;
    }
  };

  return (
    <Card className="h-100 border-0 shadow-sm overflow-hidden hover-lift">
      {/* Food Image with Overlays */}
      <div className="position-relative overflow-hidden" style={{ height: '220px' }}>
        <Card.Img 
          variant="top" 
          src={food.image} 
          className="w-100 h-100 object-fit-cover"
          style={{ transition: 'transform 0.5s ease' }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
        
        {/* Top Badges */}
        <div className="position-absolute top-0 start-0 d-flex flex-column align-items-start m-3">
          {food.isPopular && (
            <Badge bg="danger" className="mb-2 px-3 py-2 fw-normal">
              <FaFire className="me-1" /> Popular
            </Badge>
          )}
          {food.discount && (
            <Badge bg="success" className="px-3 py-2 fw-normal">
              {food.discount}% OFF
            </Badge>
          )}
        </div>
        
        {/* Favorite Button */}
        <OverlayTrigger
          placement="left"
          overlay={<Tooltip>{isFavorite ? 'Remove from favorites' : 'Add to favorites'}</Tooltip>}
        >
          <Button 
            variant={isFavorite ? "danger" : "light"} 
            size="sm" 
            className="position-absolute top-0 end-0 m-3 rounded-circle d-flex align-items-center justify-content-center"
            style={{width: '42px', height: '42px'}}
            onClick={() => setIsFavorite(!isFavorite)}
          >
            <FaHeart className={isFavorite ? "text-white" : "text-danger"} />
          </Button>
        </OverlayTrigger>
        
        {/* Category Badge */}
        <div className="position-absolute bottom-0 start-0 m-3">
          <Badge bg="light" text="dark" className="px-3 py-2 d-flex align-items-center gap-2">
            {getCategoryIcon(food.category)}
            <span>{food.category}</span>
          </Badge>
        </div>
      </div>
      
      <Card.Body className="d-flex flex-column p-4">
        {/* Food Info */}
        <div className="mb-3">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <Card.Title className="mb-0 fs-5 fw-bold text-truncate">{food.name}</Card.Title>
            <div className="d-flex align-items-center">
              <FaStar className="text-warning me-1" />
              <span className="fw-bold">{food.rating}</span>
              <span className="text-muted ms-1">({food.reviews})</span>
            </div>
          </div>
          
          <Card.Text className="text-muted small mb-0" style={{minHeight: '40px'}}>
            {food.description || "Fresh ingredients, authentic taste, delivered hot"}
          </Card.Text>
        </div>
        
        {/* Preparation Time & Calories */}
        <div className="d-flex justify-content-between text-muted small mb-3">
          <span className="d-flex align-items-center gap-1">
            <FaBolt className="text-warning" />
            {food.prepTime} min
          </span>
          <span>•</span>
          <span>{food.calories} cal</span>
          <span>•</span>
          <span>{food.spiceLevel}/5 🌶️</span>
        </div>
        
        {/* Price & Add to Cart */}
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <div>
            {food.originalPrice ? (
              <>
                <h5 className="text-danger mb-0 fw-bold">${food.price.toFixed(2)}</h5>
                <small className="text-muted text-decoration-line-through">
                  ${food.originalPrice.toFixed(2)}
                </small>
              </>
            ) : (
              <h5 className="text-warning mb-0 fw-bold">${food.price.toFixed(2)}</h5>
            )}
          </div>
          
          {/* Quantity Selector */}
          <div className="d-flex align-items-center gap-3">
            <div className="btn-group btn-group-sm" role="group">
              <button 
                className="btn btn-outline-secondary"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </button>
              <button className="btn btn-outline-secondary px-3" disabled>
                {quantity}
              </button>
              <button 
                className="btn btn-outline-secondary"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
            
            <Button 
              variant="warning" 
              className="rounded-pill px-4 d-flex align-items-center gap-2"
              onClick={() => console.log('Added to cart:', food.name, 'x', quantity)}
            >
              <FaPlus />
              <span>Add</span>
            </Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default EnhancedFoodCard;
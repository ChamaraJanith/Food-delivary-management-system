import { Card, Badge, Button } from 'react-bootstrap';
import { FaStar, FaMotorcycle, FaTag, FaHeart } from 'react-icons/fa';

const RestaurantCard = ({ restaurant }) => {
  return (
    <Card className="h-100 border-0 shadow-sm overflow-hidden hover-lift">
      <div className="position-relative">
        <Card.Img 
          variant="top" 
          src={restaurant.image}
          style={{ height: '180px', objectFit: 'cover' }}
        />
        
        {/* Favorite Button */}
        <Button 
          variant="light"
          size="sm"
          className="position-absolute top-0 end-0 m-3 rounded-circle"
          style={{width: '36px', height: '36px'}}
        >
          <FaHeart />
        </Button>
        
        {/* Restaurant Type */}
        <Badge bg="dark" className="position-absolute bottom-0 start-0 m-3">
          {restaurant.type}
        </Badge>
        
        {/* Discount Badge */}
        {restaurant.discount && (
          <Badge bg="danger" className="position-absolute top-0 start-0 m-3 px-3">
            <FaTag className="me-1" /> {restaurant.discount}% OFF
          </Badge>
        )}
      </div>
      
      <Card.Body className="p-4">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div>
            <Card.Title className="mb-1 fw-bold">{restaurant.name}</Card.Title>
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className="d-flex align-items-center">
                <FaStar className="text-warning me-1" size={14} />
                <span className="fw-bold">{restaurant.rating}</span>
                <span className="text-muted ms-1">({restaurant.reviews})</span>
              </span>
              <span className="text-muted">•</span>
              <span className="text-muted">{restaurant.cuisine}</span>
            </div>
          </div>
          <Badge bg={restaurant.isOpen ? 'success' : 'danger'}>
            {restaurant.isOpen ? 'OPEN' : 'CLOSED'}
          </Badge>
        </div>
        
        <Card.Text className="text-muted small mb-3">
          {restaurant.description}
        </Card.Text>
        
        <div className="d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-3">
            <span className="d-flex align-items-center gap-1">
              <FaMotorcycle className="text-primary" />
              <small>${restaurant.deliveryFee}</small>
            </span>
            <span className="text-muted">•</span>
            <small className="text-muted">{restaurant.deliveryTime} min</small>
            <span className="text-muted">•</span>
            <small className="text-muted">{restaurant.distance} km</small>
          </div>
          
          <Button variant="outline-warning" size="sm">
            View Menu
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default RestaurantCard;
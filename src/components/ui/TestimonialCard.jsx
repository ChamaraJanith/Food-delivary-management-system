import { Card } from 'react-bootstrap';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

const TestimonialCard = ({ testimonial }) => {
  // Safe default data to prevent crashes
  const data = testimonial || {
    name: "Happy Customer",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=200&h=200&fit=crop",
    location: "New York, USA",
    rating: 5,
    comment: "The food arrived hot and fresh! Best delivery experience I've ever had. Highly recommended!",
    order: "Mixed Grill Platter",
    deliveryTime: "25 min",
    restaurantRating: "4.9"
  };

  return (
    <Card className="border-0 shadow-sm h-100 bg-[#1a1a2e] text-white">
      <Card.Body className="p-4">
        <div className="d-flex align-items-start mb-3">
          <img
            src={data.avatar}
            alt={data.name}
            className="rounded-circle me-3"
            style={{ width: '60px', height: '60px', objectFit: 'cover' }}
          />
          <div>
            <h6 className="mb-1 fw-bold text-white">{data.name}</h6>
            <small className="text-gray-400 d-block">{data.location}</small>
            <div className="d-flex text-warning">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} size={14} className={i < data.rating ? '' : 'text-muted'} />
              ))}
            </div>
          </div>
          <FaQuoteLeft className="text-warning ms-auto opacity-25" size={32} />
        </div>

        <Card.Text className="text-gray-300">
          "{data.comment}"
        </Card.Text>

        <div className="mt-3 pt-3 border-top border-white/10">
          <small className="text-gray-400">
            Ordered: {data.order}
          </small>
          <div className="d-flex align-items-center gap-2 mt-2">
            <span className="badge bg-white/10 text-white">Delivered in {data.deliveryTime}</span>
            <span className="badge bg-success">⭐ {data.restaurantRating}</span>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default TestimonialCard;
import React, { useState, useEffect } from 'react';
import { Star, ThumbsUp, MessageCircle, Filter, TrendingUp, Award, Clock, Package, CheckCircle } from 'lucide-react';

// Mock API - Replace with your actual API calls
const mockProducts = [
  {
    id: 1,
    name: "Wireless Headphones Pro",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    category: "Audio",
    rating: 4.5,
    reviewCount: 234,
    sold: 1200,
    description: "Premium wireless headphones with noise cancellation"
  },
  {
    id: 2,
    name: "Smart Watch Ultra",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    category: "Wearables",
    rating: 4.8,
    reviewCount: 567,
    sold: 2500,
    description: "Advanced fitness tracking and health monitoring"
  },
  {
    id: 3,
    name: "Laptop Stand Aluminum",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
    category: "Accessories",
    rating: 4.3,
    reviewCount: 89,
    sold: 450,
    description: "Ergonomic laptop stand for better posture"
  }
];

const mockReviews = [
  {
    id: 1,
    productId: 1,
    userName: "Sarah Johnson",
    userAvatar: "SJ",
    rating: 5,
    date: "2024-12-15",
    title: "Absolutely Amazing!",
    comment: "These headphones exceeded my expectations. The sound quality is crystal clear and the noise cancellation works like magic. Battery life is incredible too!",
    helpful: 45,
    verified: true,
    images: []
  },
  {
    id: 2,
    productId: 1,
    userName: "Mike Chen",
    userAvatar: "MC",
    rating: 4,
    date: "2024-12-10",
    title: "Great but pricey",
    comment: "Sound quality is excellent and very comfortable for long listening sessions. Only downside is the price, but you get what you pay for.",
    helpful: 23,
    verified: true,
    images: []
  },
  {
    id: 3,
    productId: 1,
    userName: "Emma Wilson",
    userAvatar: "EW",
    rating: 5,
    date: "2024-12-05",
    title: "Best purchase this year",
    comment: "I use these daily for work calls and music. The battery lasts all day and the comfort is unmatched. Highly recommend!",
    helpful: 67,
    verified: false,
    images: []
  },
  {
    id: 4,
    productId: 2,
    userName: "Alex Turner",
    userAvatar: "AT",
    rating: 5,
    date: "2024-12-20",
    title: "Perfect fitness companion",
    comment: "The health tracking features are incredibly accurate. Sleep monitoring and heart rate detection work flawlessly. Worth every penny!",
    helpful: 89,
    verified: true,
    images: []
  },
  {
    id: 5,
    productId: 3,
    userName: "Lisa Park",
    userAvatar: "LP",
    rating: 4,
    date: "2024-12-18",
    title: "Great ergonomic improvement",
    comment: "My posture has improved significantly since using this stand. Sturdy build and looks professional on my desk.",
    helpful: 34,
    verified: true,
    images: []
  }
];

const EnhancedEcommerce = () => {
  const [activeTab, setActiveTab] = useState('reviews');
  const [selectedProduct, setSelectedProduct] = useState(mockProducts[0]);
  const [reviews, setReviews] = useState(mockReviews);
  const [sortBy, setSortBy] = useState('helpful');
  const [filterRating, setFilterRating] = useState('all');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    comment: ''
  });

  const sortedReviews = [...reviews]
    .filter(r => r.productId === selectedProduct.id)
    .filter(r => filterRating === 'all' || r.rating === parseInt(filterRating))
    .sort((a, b) => {
      if (sortBy === 'helpful') return b.helpful - a.helpful;
      if (sortBy === 'recent') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  const ratingDistribution = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.productId === selectedProduct.id && r.rating === star).length,
    percentage: (reviews.filter(r => r.productId === selectedProduct.id && r.rating === star).length / reviews.filter(r => r.productId === selectedProduct.id).length * 100) || 0
  }));

  const handleSubmitReview = () => {
    if (!newReview.title || !newReview.comment) {
      alert('Please fill in all fields');
      return;
    }
    
    const review = {
      id: reviews.length + 1,
      productId: selectedProduct.id,
      userName: "You",
      userAvatar: "U",
      rating: newReview.rating,
      date: new Date().toISOString().split('T')[0],
      title: newReview.title,
      comment: newReview.comment,
      helpful: 0,
      verified: true,
      images: []
    };
    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, title: '', comment: '' });
    setShowReviewForm(false);
  };

  const StarRating = ({ rating, size = 20, interactive = false, onChange }) => (
    <div style={{ display: 'flex', gap: '0.25rem' }}>
      {[1, 2, 3, 4, 5].map(star => (
        <Star
          key={star}
          size={size}
          fill={star <= rating ? '#fbbf24' : 'none'}
          color={star <= rating ? '#fbbf24' : '#d1d5db'}
          style={{ cursor: interactive ? 'pointer' : 'default' }}
          onClick={() => interactive && onChange && onChange(star)}
        />
      ))}
    </div>
  );

  return (
    <div style={{
      fontFamily: "'Inter', sans-serif",
      background: 'linear-gradient(to bottom, #f9fafb, #f3f4f6)',
      minHeight: '100vh',
      padding: '2rem'
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          borderRadius: '1.5rem',
          padding: '3rem',
          color: 'white',
          marginBottom: '2rem'
        }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>
            Enhanced Shopping Experience
          </h1>
          <p style={{ fontSize: '1.125rem', opacity: 0.9 }}>
            Reviews, Ratings, and Smart Features
          </p>
        </div>

        {/* Product Selector */}
        <div style={{
          background: 'white',
          borderRadius: '1rem',
          padding: '1.5rem',
          marginBottom: '2rem',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
        }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem' }}>
            Select a Product
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1rem'
          }}>
            {mockProducts.map(product => (
              <div
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                style={{
                  border: selectedProduct.id === product.id ? '3px solid #6366f1' : '2px solid #e5e7eb',
                  borderRadius: '0.75rem',
                  padding: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  background: selectedProduct.id === product.id ? '#eef2ff' : 'white'
                }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '150px',
                    objectFit: 'cover',
                    borderRadius: '0.5rem',
                    marginBottom: '0.75rem'
                  }}
                />
                <h4 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>{product.name}</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <StarRating rating={Math.round(product.rating)} size={16} />
                  <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                    {product.rating} ({product.reviewCount})
                  </span>
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#059669' }}>
                  ${product.price}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div style={{
          background: 'white',
          borderRadius: '1rem',
          padding: '2rem',
          marginBottom: '2rem',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div>
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                style={{
                  width: '100%',
                  borderRadius: '1rem',
                  marginBottom: '1rem'
                }}
              />
            </div>
            <div>
              <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1rem' }}>
                {selectedProduct.name}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <StarRating rating={Math.round(selectedProduct.rating)} size={24} />
                <span style={{ fontSize: '1.25rem', fontWeight: '600' }}>
                  {selectedProduct.rating}
                </span>
                <span style={{ color: '#6b7280' }}>
                  ({selectedProduct.reviewCount} reviews)
                </span>
              </div>
              <p style={{ color: '#6b7280', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                {selectedProduct.description}
              </p>
              <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#059669', marginBottom: '1.5rem' }}>
                ${selectedProduct.price}
              </div>
              
              {/* Product Stats */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div style={{
                  background: '#f3f4f6',
                  padding: '1rem',
                  borderRadius: '0.75rem',
                  textAlign: 'center'
                }}>
                  <TrendingUp size={24} color="#6366f1" style={{ margin: '0 auto 0.5rem' }} />
                  <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{selectedProduct.sold}</div>
                  <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Sold</div>
                </div>
                <div style={{
                  background: '#f3f4f6',
                  padding: '1rem',
                  borderRadius: '0.75rem',
                  textAlign: 'center'
                }}>
                  <Star size={24} color="#fbbf24" style={{ margin: '0 auto 0.5rem' }} />
                  <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{selectedProduct.rating}</div>
                  <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Rating</div>
                </div>
                <div style={{
                  background: '#f3f4f6',
                  padding: '1rem',
                  borderRadius: '0.75rem',
                  textAlign: 'center'
                }}>
                  <Award size={24} color="#10b981" style={{ margin: '0 auto 0.5rem' }} />
                  <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>Top</div>
                  <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Rated</div>
                </div>
              </div>

              <button style={{
                background: '#6366f1',
                color: 'white',
                border: 'none',
                padding: '1rem 2rem',
                borderRadius: '0.75rem',
                fontWeight: '700',
                fontSize: '1rem',
                cursor: 'pointer',
                width: '100%',
                transition: 'all 0.2s'
              }}>
                Add to Cart - ${selectedProduct.price}
              </button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div style={{
          background: 'white',
          borderRadius: '1rem',
          padding: '2rem',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: '800' }}>
              Customer Reviews
            </h2>
            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              style={{
                background: '#6366f1',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.75rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              {showReviewForm ? 'Cancel' : 'Write a Review'}
            </button>
          </div>

          {/* Review Form */}
          {showReviewForm && (
            <div style={{
              background: '#f9fafb',
              padding: '1.5rem',
              borderRadius: '1rem',
              marginBottom: '2rem'
            }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem' }}>
                Write Your Review
              </h3>
              <div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                    Your Rating
                  </label>
                  <StarRating
                    rating={newReview.rating}
                    size={32}
                    interactive
                    onChange={(rating) => setNewReview({ ...newReview, rating })}
                  />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                    Review Title
                  </label>
                  <input
                    type="text"
                    value={newReview.title}
                    onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                    placeholder="Sum up your experience"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '0.5rem',
                      border: '2px solid #e5e7eb',
                      fontSize: '1rem'
                    }}
                  />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                    Your Review
                  </label>
                  <textarea
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    placeholder="Share your thoughts about this product..."
                    rows={4}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '0.5rem',
                      border: '2px solid #e5e7eb',
                      fontSize: '1rem',
                      resize: 'vertical'
                    }}
                  />
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button
                    onClick={handleSubmitReview}
                    style={{
                      background: '#6366f1',
                      color: 'white',
                      border: 'none',
                      padding: '0.75rem 2rem',
                      borderRadius: '0.5rem',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Submit Review
                  </button>
                  <button
                    onClick={() => setShowReviewForm(false)}
                    style={{
                      background: '#e5e7eb',
                      color: '#374151',
                      border: 'none',
                      padding: '0.75rem 2rem',
                      borderRadius: '0.5rem',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Rating Summary */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '300px 1fr',
            gap: '2rem',
            marginBottom: '2rem',
            padding: '1.5rem',
            background: '#f9fafb',
            borderRadius: '1rem'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', fontWeight: '800', marginBottom: '0.5rem' }}>
                {selectedProduct.rating}
              </div>
              <StarRating rating={Math.round(selectedProduct.rating)} size={24} />
              <div style={{ marginTop: '0.5rem', color: '#6b7280' }}>
                Based on {selectedProduct.reviewCount} reviews
              </div>
            </div>
            <div>
              {ratingDistribution.map(({ star, count, percentage }) => (
                <div key={star} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '0.75rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', minWidth: '80px' }}>
                    <span style={{ fontWeight: '600' }}>{star}</span>
                    <Star size={16} fill="#fbbf24" color="#fbbf24" />
                  </div>
                  <div style={{
                    flex: 1,
                    height: '0.75rem',
                    background: '#e5e7eb',
                    borderRadius: '9999px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${percentage}%`,
                      height: '100%',
                      background: '#fbbf24',
                      transition: 'width 0.3s'
                    }} />
                  </div>
                  <div style={{ minWidth: '60px', textAlign: 'right', color: '#6b7280' }}>
                    {count} reviews
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Filters and Sort */}
          <div style={{
            display: 'flex',
            gap: '1rem',
            marginBottom: '1.5rem',
            flexWrap: 'wrap'
          }}>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                border: '2px solid #e5e7eb',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              <option value="helpful">Most Helpful</option>
              <option value="recent">Most Recent</option>
              <option value="rating">Highest Rating</option>
            </select>
            <select
              value={filterRating}
              onChange={(e) => setFilterRating(e.target.value)}
              style={{
                padding: '0.75rem 1rem',
                borderRadius: '0.5rem',
                border: '2px solid #e5e7eb',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              <option value="all">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>

          {/* Reviews List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {sortedReviews.map(review => (
              <div
                key={review.id}
                style={{
                  padding: '1.5rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '1rem',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{
                    width: '3rem',
                    height: '3rem',
                    borderRadius: '50%',
                    background: '#6366f1',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '700',
                    fontSize: '1.25rem',
                    flexShrink: 0
                  }}>
                    {review.userAvatar}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem', flexWrap: 'wrap' }}>
                      <span style={{ fontWeight: '700' }}>{review.userName}</span>
                      {review.verified && (
                        <span style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          background: '#dcfce7',
                          color: '#166534',
                          padding: '0.125rem 0.5rem',
                          borderRadius: '9999px',
                          fontSize: '0.75rem',
                          fontWeight: '600'
                        }}>
                          <CheckCircle size={12} /> Verified Purchase
                        </span>
                      )}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <StarRating rating={review.rating} size={16} />
                      <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                        {review.date}
                      </span>
                    </div>
                  </div>
                </div>
                <h4 style={{ fontWeight: '700', marginBottom: '0.5rem', fontSize: '1.125rem' }}>
                  {review.title}
                </h4>
                <p style={{ color: '#374151', lineHeight: '1.6', marginBottom: '1rem' }}>
                  {review.comment}
                </p>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                  <button style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'transparent',
                    border: '2px solid #e5e7eb',
                    padding: '0.5rem 1rem',
                    borderRadius: '0.5rem',
                    cursor: 'pointer',
                    fontWeight: '600',
                    transition: 'all 0.2s'
                  }}>
                    <ThumbsUp size={16} />
                    Helpful ({review.helpful})
                  </button>
                  <button style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'transparent',
                    border: '2px solid #e5e7eb',
                    padding: '0.5rem 1rem',
                    borderRadius: '0.5rem',
                    cursor: 'pointer',
                    fontWeight: '600',
                    transition: 'all 0.2s'
                  }}>
                    <MessageCircle size={16} />
                    Reply
                  </button>
                </div>
              </div>
            ))}
          </div>

          {sortedReviews.length === 0 && (
            <div style={{
              textAlign: 'center',
              padding: '4rem 2rem',
              color: '#6b7280'
            }}>
              <MessageCircle size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem', color: '#374151' }}>
                No reviews yet
              </h3>
              <p>Be the first to review this product!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnhancedEcommerce;
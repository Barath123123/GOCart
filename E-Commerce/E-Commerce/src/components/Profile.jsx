import React, { useState, useEffect } from 'react';
import { User, Mail, Calendar, ShoppingBag, MapPin, Phone, Edit2, ArrowLeft, Shield, Save, X, Upload } from 'lucide-react';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: 'Inter', sans-serif;
  }
  
  .profile-container {
    min-height: 100vh;
    background: linear-gradient(to bottom right, #f9fafb, #f3f4f6);
    padding: 2rem 1rem;
  }
  
  .profile-wrapper {
    max-width: 1200px;
    margin: 0 auto;
  }
  
  .back-button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    color: #4f46e5;
    background: white;
    padding: 0.75rem 1.5rem;
    border-radius: 0.75rem;
    border: none;
    cursor: pointer;
    font-weight: 600;
    margin-bottom: 1.5rem;
    transition: all 0.2s;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }
  
  .back-button:hover {
    background: #f9fafb;
    transform: translateX(-4px);
  }
  
  .profile-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 1.5rem;
    padding: 2rem;
    color: white;
    margin-bottom: 2rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  }
  
  .header-content {
    display: flex;
    align-items: center;
    gap: 2rem;
    flex-wrap: wrap;
  }
  
  .profile-avatar-large {
    width: 8rem;
    height: 8rem;
    border-radius: 50%;
    background: white;
    color: #667eea;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 3rem;
    font-weight: 700;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
    overflow: hidden;
    position: relative;
  }
  
  .profile-avatar-large img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .profile-avatar-fallback {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .avatar-edit-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.7);
    color: white;
    padding: 0.5rem;
    text-align: center;
    font-size: 0.75rem;
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.2s;
  }
  
  .profile-avatar-large:hover .avatar-edit-overlay {
    opacity: 1;
  }
  
  .header-info {
    flex: 1;
  }
  
  .profile-name {
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
  }
  
  .profile-email {
    font-size: 1.125rem;
    opacity: 0.9;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .profile-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
  }
  
  .stat-card {
    background: white;
    padding: 1.5rem;
    border-radius: 1rem;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
    transition: all 0.3s;
  }
  
  .stat-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  }
  
  .stat-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1rem;
  }
  
  .stat-icon {
    width: 3rem;
    height: 3rem;
    border-radius: 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
  }
  
  .stat-icon.purple {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
  }
  
  .stat-icon.green {
    background: linear-gradient(135deg, #34d399 0%, #059669 100%);
    color: white;
  }
  
  .stat-icon.blue {
    background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);
    color: white;
  }
  
  .stat-icon.orange {
    background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
    color: white;
  }
  
  .stat-content h3 {
    font-size: 0.875rem;
    color: #6b7280;
    font-weight: 500;
  }
  
  .stat-value {
    font-size: 1.875rem;
    font-weight: 700;
    color: #1f2937;
  }
  
  .profile-details {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  @media (min-width: 768px) {
    .profile-details {
      grid-template-columns: 2fr 1fr;
    }
  }
  
  .details-card {
    background: white;
    padding: 2rem;
    border-radius: 1rem;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  }
  
  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 2px solid #f3f4f6;
  }
  
  .card-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1f2937;
  }
  
  .button-group {
    display: flex;
    gap: 0.5rem;
  }
  
  .edit-button {
    background: #4f46e5;
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 600;
    transition: all 0.2s;
  }
  
  .edit-button:hover {
    background: #4338ca;
  }
  
  .save-button {
    background: #10b981;
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 600;
    transition: all 0.2s;
  }
  
  .save-button:hover {
    background: #059669;
  }
  
  .save-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  .cancel-button {
    background: #6b7280;
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 600;
    transition: all 0.2s;
  }
  
  .cancel-button:hover {
    background: #4b5563;
  }
  
  .info-group {
    margin-bottom: 1.5rem;
  }
  
  .info-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    color: #6b7280;
    font-weight: 600;
    margin-bottom: 0.5rem;
  }
  
  .info-value {
    font-size: 1rem;
    color: #1f2937;
    padding: 0.75rem;
    background: #f9fafb;
    border-radius: 0.5rem;
    border: 1px solid #e5e7eb;
  }
  
  .info-value.empty {
    color: #9ca3af;
    font-style: italic;
  }
  
  .edit-input {
    width: 100%;
    font-size: 1rem;
    color: #1f2937;
    padding: 0.75rem;
    background: white;
    border-radius: 0.5rem;
    border: 2px solid #e5e7eb;
    transition: all 0.2s;
    font-family: 'Inter', sans-serif;
  }
  
  .edit-input:focus {
    outline: none;
    border-color: #4f46e5;
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
  }
  
  .activity-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .activity-item {
    padding: 1rem;
    background: #f9fafb;
    border-radius: 0.75rem;
    border-left: 4px solid #4f46e5;
  }
  
  .activity-title {
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 0.25rem;
  }
  
  .activity-date {
    font-size: 0.875rem;
    color: #6b7280;
  }
  
  .no-data {
    text-align: center;
    padding: 2rem;
    color: #9ca3af;
  }
  
  .message {
    padding: 0.75rem 1rem;
    border-radius: 0.5rem;
    margin-bottom: 1rem;
    font-size: 0.875rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .message.success {
    background: #d1fae5;
    color: #065f46;
    border: 1px solid #10b981;
  }
  
  .message.error {
    background: #fee2e2;
    color: #991b1b;
    border: 1px solid #ef4444;
  }
  
  .hidden-file-input {
    display: none;
  }
  
  @media (max-width: 767px) {
    .profile-name {
      font-size: 1.875rem;
    }
    
    .profile-avatar-large {
      width: 6rem;
      height: 6rem;
      font-size: 2rem;
    }
    
    .header-content {
      flex-direction: column;
      text-align: center;
    }
  }
`;

const Profile = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({});
  const [message, setMessage] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);
  const [newProfileImage, setNewProfileImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [orders, setOrders] = useState([]);
  const [totalOrders, setTotalOrders] = useState(0);
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        console.log('User data:', parsedUser);
        setUser(parsedUser);
        setEditedData(parsedUser);
        loadUserOrders(parsedUser.id);
      } catch (error) {
        console.error('Error parsing user data:', error);
        setMessage({ type: 'error', text: 'Error loading user data' });
      }
    }
  }, []);

  const loadUserOrders = async (userId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/orders/${userId}`);
      const data = await response.json();
      
      if (data.success) {
        setOrders(data.orders);
        setTotalOrders(data.orders.length);
        // Get the 3 most recent orders
        setRecentOrders(data.orders.slice(0, 3));
      }
    } catch (error) {
      console.error('Error loading orders:', error);
    }
  };

  const getProfileImageUrl = () => {
    if (!user) return null;
    
    const imagePath = user.profile_image || user.profileImage || user.image || user.avatar;
    
    if (!imagePath) return null;
    
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath;
    }
    
    return `http://localhost:5000${imagePath}`;
  };

  const getUserDisplayName = () => {
    if (!user) return 'Guest User';
    return user.full_name || user.fullName || user.name || user.username || user.email?.split('@')[0] || 'User';
  };

  const getUserInitials = () => {
    const name = getUserDisplayName();
    return name.charAt(0).toUpperCase();
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleBack = () => {
    window.history.back();
  };

  const handleEdit = () => {
    setIsEditing(true);
    setMessage({ type: '', text: '' });
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedData(user);
    setNewProfileImage(null);
    setImagePreview(null);
    setMessage({ type: '', text: '' });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setMessage({ type: 'error', text: 'Please select an image file' });
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        setMessage({ type: 'error', text: 'Image size must be less than 5MB' });
        return;
      }
      
      setNewProfileImage(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      
      setMessage({ type: 'success', text: 'Image selected. Click Save to upload.' });
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage({ type: '', text: '' });

    try {
      const formData = new FormData();
      
      // Add updated fields
      if (editedData.full_name !== user.full_name) {
        formData.append('full_name', editedData.full_name || '');
      }
      if (editedData.phone_number !== user.phone_number) {
        formData.append('phone_number', editedData.phone_number || '');
      }
      if (editedData.address !== user.address) {
        formData.append('address', editedData.address || '');
      }
      if (editedData.date_of_birth !== user.date_of_birth) {
        formData.append('date_of_birth', editedData.date_of_birth || '');
      }
      
      // Add profile image if changed
      if (newProfileImage) {
        formData.append('profileImage', newProfileImage);
      }

      const token = localStorage.getItem('token');
      
      // FIXED: Use the correct endpoint /api/auth/:id
      const response = await fetch(`http://localhost:5000/api/auth/${user.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();

      if (response.ok && data.success) {
        const updatedUser = { ...user, ...editedData };
        if (data.user?.profile_image) {
          updatedUser.profile_image = data.user.profile_image;
        }
        
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setUser(updatedUser);
        setIsEditing(false);
        setNewProfileImage(null);
        setImagePreview(null);
        setMessage({ type: 'success', text: '✓ Profile updated successfully!' });
        
        setTimeout(() => {
          setMessage({ type: '', text: '' });
        }, 3000);
      } else {
        setMessage({ type: 'error', text: '✗ ' + (data.message || 'Failed to update profile') });
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      setMessage({ type: 'error', text: '✗ Failed to update profile. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  if (!user) {
    return (
      <>
        <style>{styles}</style>
        <div className="profile-container">
          <div className="profile-wrapper">
            <button className="back-button" onClick={handleBack}>
              <ArrowLeft size={20} />
              Back to Home
            </button>
            <div className="no-data">
              <p>No user data found. Please log in.</p>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>
      <div className="profile-container">
        <div className="profile-wrapper">
          <button className="back-button" onClick={handleBack}>
            <ArrowLeft size={20} />
            Back to Home
          </button>

          <div className="profile-header">
            <div className="header-content">
              <div className="profile-avatar-large">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" />
                ) : getProfileImageUrl() ? (
                  <img 
                    src={getProfileImageUrl()} 
                    alt={getUserDisplayName()}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div 
                  className="profile-avatar-fallback" 
                  style={{ display: (imagePreview || getProfileImageUrl()) ? 'none' : 'flex' }}
                >
                  {getUserInitials()}
                </div>
                {isEditing && (
                  <>
                    <input
                      type="file"
                      id="profile-image-input"
                      className="hidden-file-input"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                    <label htmlFor="profile-image-input" className="avatar-edit-overlay">
                      <Upload size={16} style={{ display: 'inline' }} /> Change Photo
                    </label>
                  </>
                )}
              </div>
              <div className="header-info">
                <h1 className="profile-name">{getUserDisplayName()}</h1>
                <p className="profile-email">
                  <Mail size={20} />
                  {user.email || 'No email provided'}
                </p>
              </div>
            </div>
          </div>

          <div className="profile-stats">
            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon purple">
                  <ShoppingBag size={24} />
                </div>
                <div className="stat-content">
                  <h3>Total Orders</h3>
                  <div className="stat-value">{totalOrders}</div>
                </div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon green">
                  <User size={24} />
                </div>
                <div className="stat-content">
                  <h3>Account Status</h3>
                  <div className="stat-value" style={{fontSize: '1.25rem'}}>Active</div>
                </div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon blue">
                  <Calendar size={24} />
                </div>
                <div className="stat-content">
                  <h3>Member Since</h3>
                  <div className="stat-value" style={{fontSize: '1rem'}}>
                    {formatDate(user.created_at || user.createdAt)}
                  </div>
                </div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon orange">
                  <Shield size={24} />
                </div>
                <div className="stat-content">
                  <h3>User ID</h3>
                  <div className="stat-value" style={{fontSize: '1.25rem'}}>#{user.id || 'N/A'}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="profile-details">
            <div className="details-card">
              <div className="card-header">
                <h2 className="card-title">Personal Information</h2>
                <div className="button-group">
                  {!isEditing ? (
                    <button className="edit-button" onClick={handleEdit}>
                      <Edit2 size={16} />
                      Edit
                    </button>
                  ) : (
                    <>
                      <button className="save-button" onClick={handleSave} disabled={saving}>
                        <Save size={16} />
                        {saving ? 'Saving...' : 'Save'}
                      </button>
                      <button className="cancel-button" onClick={handleCancel}>
                        <X size={16} />
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>

              {message.text && (
                <div className={`message ${message.type}`}>
                  {message.text}
                </div>
              )}

              <div className="info-group">
                <div className="info-label">
                  <User size={16} />
                  Full Name
                </div>
                {isEditing ? (
                  <input
                    type="text"
                    name="full_name"
                    className="edit-input"
                    value={editedData.full_name || ''}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                  />
                ) : (
                  <div className="info-value">{getUserDisplayName()}</div>
                )}
              </div>

              <div className="info-group">
                <div className="info-label">
                  <Mail size={16} />
                  Email Address
                </div>
                <div className="info-value">{user.email || 'Not provided'}</div>
              </div>

              <div className="info-group">
                <div className="info-label">
                  <Phone size={16} />
                  Phone Number
                </div>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phone_number"
                    className="edit-input"
                    value={editedData.phone_number || ''}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                  />
                ) : (
                  <div className={`info-value ${!user.phone_number ? 'empty' : ''}`}>
                    {user.phone_number || 'Not provided'}
                  </div>
                )}
              </div>

              <div className="info-group">
                <div className="info-label">
                  <MapPin size={16} />
                  Address
                </div>
                {isEditing ? (
                  <input
                    type="text"
                    name="address"
                    className="edit-input"
                    value={editedData.address || ''}
                    onChange={handleInputChange}
                    placeholder="Enter your address"
                  />
                ) : (
                  <div className={`info-value ${!user.address ? 'empty' : ''}`}>
                    {user.address || 'Not provided'}
                  </div>
                )}
              </div>

              <div className="info-group">
                <div className="info-label">
                  <Calendar size={16} />
                  Date of Birth
                </div>
                {isEditing ? (
                  <input
                    type="date"
                    name="date_of_birth"
                    className="edit-input"
                    value={editedData.date_of_birth || ''}
                    onChange={handleInputChange}
                    max={new Date().toISOString().split('T')[0]}
                  />
                ) : (
                  <div className={`info-value ${!user.date_of_birth ? 'empty' : ''}`}>
                    {user.date_of_birth || user.dateOfBirth || 'Not provided'}
                  </div>
                )}
              </div>
            </div>

            <div className="details-card">
              <div className="card-header">
                <h2 className="card-title">Recent Activity</h2>
              </div>

              <div className="activity-list">
                <div className="activity-item">
                  <div className="activity-title">Account Created</div>
                  <div className="activity-date">
                    {formatDate(user.created_at || user.createdAt)}
                  </div>
                </div>

                {recentOrders.length > 0 ? (
                  recentOrders.map((order) => (
                    <div key={order.id} className="activity-item">
                      <div className="activity-title">
                        Order #{order.id} - ${parseFloat(order.total).toFixed(2)}
                      </div>
                      <div className="activity-date">
                        {formatDate(order.created_at)} • {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-data" style={{padding: '1rem', fontSize: '0.875rem'}}>
                    No order history yet
                  </div>
                )}
                
                {totalOrders > 3 && (
                  <div style={{ 
                    textAlign: 'center', 
                    marginTop: '1rem', 
                    padding: '0.75rem',
                    background: '#f3f4f6',
                    borderRadius: '0.5rem',
                    fontSize: '0.875rem',
                    color: '#6b7280'
                  }}>
                    + {totalOrders - 3} more orders
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
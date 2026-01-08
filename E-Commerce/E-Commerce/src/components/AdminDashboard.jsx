import React, { useState, useEffect } from "react";

const API_URL = 'http://localhost:5000/api';

const AdminDashboard = () => {
  const [view, setView] = useState("dashboard");
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalUsers: 0,
    totalOrders: 0
  });
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
    image: null
  });
  const [editingProduct, setEditingProduct] = useState(null);
  const [updatingOrderStatus, setUpdatingOrderStatus] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    await Promise.all([loadProducts(), loadUsers(), loadOrders(), loadStats()]);
  };

  const loadProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/products`);
      const data = await response.json();
      if (data.success) setProducts(data.products);
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const loadUsers = async () => {
    try {
      const response = await fetch(`${API_URL}/users`);
      const data = await response.json();
      if (data.success) setUsers(data.users);
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  const loadOrders = async () => {
    try {
      const response = await fetch(`${API_URL}/admin/orders`);
      const data = await response.json();
      console.log('Orders response:', data);
      if (data.success) {
        setOrders(data.orders);
      }
    } catch (error) {
      console.error('Error loading orders:', error);
    }
  };

  const loadStats = async () => {
    try {
      const response = await fetch(`${API_URL}/dashboard/stats`);
      const data = await response.json();
      if (data.success) setStats(data.stats);
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    setUpdatingOrderStatus(orderId);
    try {
      const response = await fetch(`${API_URL}/orders/update-status/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await response.json();
      
      if (data.success) {
        alert('✅ Order status updated!');
        await loadOrders();
        await loadStats();
      } else {
        alert('❌ Failed to update status');
      }
    } catch (error) {
      console.error('Error updating status:', error);
      alert('❌ Error connecting to server');
    } finally {
      setUpdatingOrderStatus(null);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setFormData({ ...formData, image: file });
  };

  const handleAddProduct = async () => {
    if (formData.name && formData.price && formData.category && formData.stock) {
      setLoading(true);
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('price', formData.price);
      formDataToSend.append('category', formData.category);
      formDataToSend.append('stock', formData.stock);
      formDataToSend.append('description', formData.description);
      if (formData.image) formDataToSend.append('image', formData.image);

      try {
        const response = await fetch(`${API_URL}/products`, {
          method: 'POST',
          body: formDataToSend
        });
        const data = await response.json();
        if (data.success) {
          alert("✅ Product added!");
          setFormData({ name: "", price: "", category: "", stock: "", description: "", image: null });
          await loadProducts();
          await loadStats();
          setView("products");
        } else {
          alert("❌ Error: " + (data.error || "Failed"));
        }
      } catch (error) {
        console.error('Error:', error);
        alert("❌ Connection error");
      } finally {
        setLoading(false);
      }
    } else {
      alert("⚠️ Fill required fields");
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price,
      category: product.category,
      stock: product.stock,
      description: product.description || "",
      image: null
    });
    setView("add");
  };

  const handleUpdateProduct = async () => {
    if (formData.name && formData.price && formData.category && formData.stock) {
      setLoading(true);
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('price', formData.price);
      formDataToSend.append('category', formData.category);
      formDataToSend.append('stock', formData.stock);
      formDataToSend.append('description', formData.description);
      if (formData.image) formDataToSend.append('image', formData.image);

      try {
        const response = await fetch(`${API_URL}/products/${editingProduct.id}`, {
          method: 'PUT',
          body: formDataToSend
        });
        const data = await response.json();
        if (data.success) {
          alert("✅ Product updated!");
          setFormData({ name: "", price: "", category: "", stock: "", description: "", image: null });
          setEditingProduct(null);
          await loadProducts();
          await loadStats();
          setView("products");
        } else {
          alert("❌ Error: " + (data.error || "Failed"));
        }
      } catch (error) {
        console.error('Error:', error);
        alert("❌ Connection error");
      } finally {
        setLoading(false);
      }
    } else {
      alert("⚠️ Fill required fields");
    }
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
    setFormData({ name: "", price: "", category: "", stock: "", description: "", image: null });
    setView("products");
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm("Delete this product?")) {
      try {
        const response = await fetch(`${API_URL}/products/${productId}`, { method: 'DELETE' });
        const data = await response.json();
        if (data.success) {
          alert("✅ Deleted!");
          await loadProducts();
          await loadStats();
        } else {
          alert("❌ Error deleting");
        }
      } catch (error) {
        console.error('Error:', error);
        alert("❌ Connection error");
      }
    }
  };

  const styles = {
    container: { display: 'flex', minHeight: '100vh', backgroundColor: '#f3f4f6', fontFamily: 'system-ui, -apple-system, sans-serif' },
    sidebar: { width: '260px', backgroundColor: '#ffffff', borderRight: '1px solid #e5e7eb', boxShadow: '2px 0 10px rgba(0,0,0,0.05)', padding: '24px 16px' },
    sidebarTitle: { fontSize: '32px', fontWeight: '800', color: '#4f46e5', textAlign: 'center', marginBottom: '32px' },
    sidebarNav: { display: 'flex', flexDirection: 'column', gap: '12px' },
    sidebarBtn: { padding: '12px 16px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left', fontSize: '15px', backgroundColor: '#f9fafb', color: '#374151' },
    sidebarBtnActive: { backgroundColor: '#4f46e5', color: 'white', boxShadow: '0 4px 6px rgba(79, 70, 229, 0.3)' },
    mainContent: { flex: 1, padding: '32px', overflowY: 'auto' },
    sectionTitle: { fontSize: '28px', fontWeight: '700', color: '#1f2937', marginBottom: '32px' },
    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '32px' },
    statCard: { padding: '32px', borderRadius: '16px', color: 'white', boxShadow: '0 10px 25px rgba(0,0,0,0.15)' },
    statCardBlue: { background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)' },
    statCardPurple: { background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)' },
    statCardGreen: { background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' },
    statLabel: { fontSize: '14px', opacity: '0.9', marginBottom: '8px' },
    statValue: { fontSize: '40px', fontWeight: '800' },
    formCard: { backgroundColor: 'white', padding: '32px', borderRadius: '16px', maxWidth: '700px', boxShadow: '0 10px 25px rgba(0,0,0,0.08)' },
    formLabel: { display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' },
    inputField: { width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid #d1d5db', marginBottom: '20px', fontSize: '15px', boxSizing: 'border-box' },
    textarea: { minHeight: '120px', resize: 'vertical' },
    submitBtn: { width: '100%', padding: '16px', background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', border: 'none', color: 'white', fontSize: '16px', fontWeight: '700', borderRadius: '10px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)', opacity: loading ? 0.6 : 1, pointerEvents: loading ? 'none' : 'auto' },
    cancelBtn: { width: '100%', padding: '16px', background: '#6b7280', border: 'none', color: 'white', fontSize: '16px', fontWeight: '700', borderRadius: '10px', cursor: 'pointer', marginTop: '12px' },
    tableCard: { backgroundColor: 'white', padding: '24px', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.08)', overflowX: 'auto' },
    table: { width: '100%', borderCollapse: 'collapse', marginTop: '16px' },
    tableHeader: { background: 'linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)', color: 'white' },
    th: { padding: '16px', textAlign: 'left', fontWeight: '600' },
    td: { padding: '16px', borderBottom: '1px solid #e5e7eb' },
    trEven: { backgroundColor: '#f9fafb' },
    badge: { display: 'inline-block', padding: '4px 12px', borderRadius: '12px', fontSize: '13px', fontWeight: '600' },
    badgeGreen: { backgroundColor: '#d1fae5', color: '#065f46' },
    badgeYellow: { backgroundColor: '#fef3c7', color: '#92400e' },
    badgeRed: { backgroundColor: '#fee2e2', color: '#991b1b' },
    badgeBlue: { backgroundColor: '#dbeafe', color: '#1e40af' },
    actionBtn: { padding: '6px 12px', marginRight: '8px', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer', fontSize: '13px' },
    actionBtnBlue: { backgroundColor: '#dbeafe', color: '#1e40af' },
    actionBtnRed: { backgroundColor: '#fee2e2', color: '#991b1b' },
    productImage: { width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px', border: '2px solid #e5e7eb' },
    emptyState: { textAlign: 'center', padding: '60px 20px', color: '#6b7280' },
    orderCard: { marginBottom: '20px', backgroundColor: '#f9fafb', padding: '20px', borderRadius: '12px', border: '1px solid #e5e7eb' },
    orderHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px', paddingBottom: '16px', borderBottom: '2px solid #e5e7eb' },
    orderItem: { display: 'flex', alignItems: 'center', padding: '12px', backgroundColor: 'white', borderRadius: '8px', marginBottom: '8px', gap: '16px' },
    orderItemImage: { width: '50px', height: '50px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #e5e7eb' },
    statusSelect: { padding: '8px 12px', borderRadius: '8px', border: '1px solid #d1d5db', fontWeight: '600', fontSize: '14px', cursor: 'pointer', backgroundColor: 'white' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        <h1 style={styles.sidebarTitle}>Admin</h1>
        <nav style={styles.sidebarNav}>
          {['dashboard', 'add', 'products', 'users', 'orders'].map(item => (
            <button
              key={item}
              onClick={() => {
                setView(item);
                if (item !== 'add') {
                  setEditingProduct(null);
                  setFormData({ name: "", price: "", category: "", stock: "", description: "", image: null });
                }
              }}
              style={{ ...styles.sidebarBtn, ...(view === item ? styles.sidebarBtnActive : {}) }}
              onMouseEnter={(e) => { if (view !== item) { e.target.style.backgroundColor = '#eef2ff'; e.target.style.color = '#4f46e5'; }}}
              onMouseLeave={(e) => { if (view !== item) { e.target.style.backgroundColor = '#f9fafb'; e.target.style.color = '#374151'; }}}
            >
              {item === 'dashboard' && '📊 Dashboard'}
              {item === 'add' && '➕ Add Product'}
              {item === 'products' && '📦 View Products'}
              {item === 'users' && '👥 Users'}
              {item === 'orders' && '🛒 Orders'}
            </button>
          ))}
        </nav>
      </div>

      <div style={styles.mainContent}>
        {view === "dashboard" && (
          <div>
            <h2 style={styles.sectionTitle}>Dashboard Overview</h2>
            <div style={styles.statsGrid}>
              <div style={{ ...styles.statCard, ...styles.statCardBlue }}>
                <p style={styles.statLabel}>Total Users</p>
                <h3 style={styles.statValue}>{stats.totalUsers}</h3>
              </div>
              <div style={{ ...styles.statCard, ...styles.statCardPurple }}>
                <p style={styles.statLabel}>Total Products</p>
                <h3 style={styles.statValue}>{stats.totalProducts}</h3>
              </div>
              <div style={{ ...styles.statCard, ...styles.statCardGreen }}>
                <p style={styles.statLabel}>Total Orders</p>
                <h3 style={styles.statValue}>{stats.totalOrders}</h3>
              </div>
            </div>
          </div>
        )}

        {view === "add" && (
          <div>
            <h2 style={styles.sectionTitle}>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
            <div style={styles.formCard}>
              <div>
                <label style={styles.formLabel}>Product Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Enter product name" style={styles.inputField} />
              </div>
              <div>
                <label style={styles.formLabel}>Price ($) *</label>
                <input type="number" name="price" value={formData.price} onChange={handleInputChange} placeholder="0.00" step="0.01" style={styles.inputField} />
              </div>
              <div>
                <label style={styles.formLabel}>Category *</label>
                <input type="text" name="category" value={formData.category} onChange={handleInputChange} placeholder="e.g., Electronics" style={styles.inputField} />
              </div>
              <div>
                <label style={styles.formLabel}>Stock Quantity *</label>
                <input type="number" name="stock" value={formData.stock} onChange={handleInputChange} placeholder="0" style={styles.inputField} />
              </div>
              <div>
                <label style={styles.formLabel}>Product Image</label>
                <input type="file" accept="image/*" onChange={handleImageChange} style={styles.inputField} />
                {editingProduct?.image && (
                  <div style={{ marginTop: '8px', marginBottom: '12px' }}>
                    <p style={{ fontSize: '13px', color: '#6b7280', marginBottom: '8px' }}>Current image:</p>
                    <img src={`http://localhost:5000${editingProduct.image}`} alt="Current" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px', border: '2px solid #e5e7eb' }} />
                  </div>
                )}
              </div>
              <div>
                <label style={styles.formLabel}>Description</label>
                <textarea name="description" value={formData.description} onChange={handleInputChange} placeholder="Enter product description" style={{ ...styles.inputField, ...styles.textarea }} />
              </div>
              <button onClick={editingProduct ? handleUpdateProduct : handleAddProduct} style={styles.submitBtn} disabled={loading}>
                {loading ? '⏳ Saving...' : editingProduct ? '✓ Update Product' : '✓ Add Product'}
              </button>
              {editingProduct && <button onClick={handleCancelEdit} style={styles.cancelBtn}>Cancel</button>}
            </div>
          </div>
        )}

        {view === "products" && (
          <div>
            <h2 style={styles.sectionTitle}>Products Inventory</h2>
            <div style={styles.tableCard}>
              {products.length > 0 ? (
                <table style={styles.table}>
                  <thead style={styles.tableHeader}>
                    <tr>
                      <th style={styles.th}>ID</th>
                      <th style={styles.th}>Image</th>
                      <th style={styles.th}>Name</th>
                      <th style={styles.th}>Category</th>
                      <th style={styles.th}>Price</th>
                      <th style={styles.th}>Stock</th>
                      <th style={styles.th}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product, index) => (
                      <tr key={product.id} style={index % 2 === 1 ? styles.trEven : {}}>
                        <td style={styles.td}>{product.id}</td>
                        <td style={styles.td}>
                          {product.image ? (
                            <img src={`http://localhost:5000${product.image}`} alt={product.name} style={styles.productImage} />
                          ) : (
                            <div style={{ ...styles.productImage, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e5e7eb' }}>📦</div>
                          )}
                        </td>
                        <td style={{ ...styles.td, fontWeight: '600' }}>{product.name}</td>
                        <td style={styles.td}>{product.category}</td>
                        <td style={{ ...styles.td, color: '#059669', fontWeight: '700' }}>${parseFloat(product.price).toFixed(2)}</td>
                        <td style={styles.td}>
                          <span style={{ ...styles.badge, ...(product.stock > 50 ? styles.badgeGreen : product.stock > 20 ? styles.badgeYellow : styles.badgeRed) }}>
                            {product.stock}
                          </span>
                        </td>
                        <td style={styles.td}>
                          <button style={{ ...styles.actionBtn, ...styles.actionBtnBlue }} onClick={() => handleEditProduct(product)}>Edit</button>
                          <button style={{ ...styles.actionBtn, ...styles.actionBtnRed }} onClick={() => handleDeleteProduct(product.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div style={styles.emptyState}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>📦</div>
                  <h3>No Products Yet</h3>
                  <p>Add your first product to get started</p>
                </div>
              )}
            </div>
          </div>
        )}

        {view === "users" && (
          <div>
            <h2 style={styles.sectionTitle}>User Management</h2>
            <div style={styles.tableCard}>
              {users.length > 0 ? (
                <table style={styles.table}>
                  <thead style={styles.tableHeader}>
                    <tr>
                      <th style={styles.th}>ID</th>
                      <th style={styles.th}>Profile</th>
                      <th style={styles.th}>Name</th>
                      <th style={styles.th}>Email</th>
                      <th style={styles.th}>Phone</th>
                      <th style={styles.th}>Status</th>
                      <th style={styles.th}>Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user, index) => (
                      <tr key={user.id} style={index % 2 === 1 ? styles.trEven : {}}>
                        <td style={styles.td}>{user.id}</td>
                        <td style={styles.td}>
                          {user.profile_image ? (
                            <img src={`http://localhost:5000${user.profile_image}`} alt={user.full_name} style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #e5e7eb' }} />
                          ) : (
                            <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: '#4f46e5', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '18px' }}>
                              {user.full_name?.charAt(0).toUpperCase() || '?'}
                            </div>
                          )}
                        </td>
                        <td style={{ ...styles.td, fontWeight: '600' }}>{user.full_name || user.name || 'N/A'}</td>
                        <td style={styles.td}>{user.email || 'N/A'}</td>
                        <td style={styles.td}>{user.phone_number || <span style={{ color: '#9ca3af', fontStyle: 'italic' }}>Not provided</span>}</td>
                        <td style={styles.td}>
                          <span style={{ ...styles.badge, ...(user.status === 'active' ? styles.badgeGreen : styles.badgeRed) }}>{user.status || 'active'}</span>
                        </td>
                        <td style={styles.td}>
                          {user.created_at ? new Date(user.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div style={styles.emptyState}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>👥</div>
                  <h3>No Users Found</h3>
                  <p>Register users to see them here</p>
                </div>
              )}
            </div>
          </div>
        )}

        {view === "orders" && (
          <div>
            <h2 style={styles.sectionTitle}>Order Management</h2>
            {orders.length > 0 ? (
              <div>
                {orders.map((order) => (
                  <div key={order.id} style={styles.orderCard}>
                    <div style={styles.orderHeader}>
                      <div>
                        <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>Order #{order.id}</div>
                        <div style={{ fontSize: '14px', color: '#6b7280' }}>Customer: {order.user_name || 'N/A'} ({order.email})</div>
                        <div style={{ fontSize: '13px', color: '#9ca3af', marginTop: '4px' }}>
                          {new Date(order.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                      <div>
                        <select value={order.status} onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)} style={styles.statusSelect} disabled={updatingOrderStatus === order.id}>
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '600', color: '#6b7280', marginBottom: '12px' }}>Order Items:</div>
                      {order.items && order.items.map((item, index) => (
                        <div key={index} style={styles.orderItem}>
                          {item.image ? (
                            <img src={`http://localhost:5000${item.image}`} alt={item.name} style={styles.orderItemImage} />
                          ) : (
                            <div style={{ ...styles.orderItemImage, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e5e7eb' }}>📦</div>
                          )}
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: '600', marginBottom: '2px' }}>{item.name}</div>
                            <div style={{ fontSize: '13px', color: '#6b7280' }}>Qty: {item.quantity} × ${parseFloat(item.price).toFixed(2)}</div>
                          </div>
                          <div style={{ fontWeight: '700', color: '#059669' }}>${parseFloat(item.subtotal).toFixed(2)}</div>
                        </div>
                      ))}
                    </div>

                    <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '2px solid #e5e7eb', display: 'flex', justifyContent: 'flex-end' }}>
                      <div style={{ fontSize: '18px', fontWeight: '700', color: '#059669' }}>Total: ${parseFloat(order.total).toFixed(2)}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={styles.emptyState}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🛒</div>
                <h3>No Orders Found</h3>
                <p>Orders will appear here</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
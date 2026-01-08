const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('../config/database');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads/profiles');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = 'profile-' + Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'your-secret-key', {
    expiresIn: '7d'
  });
};

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ 
      success: false, 
      message: 'Access token required' 
    });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) {
      return res.status(403).json({ 
        success: false, 
        message: 'Invalid or expired token' 
      });
    }
    req.user = user;
    next();
  });
};

// ============================================
// AUTHENTICATION ROUTES
// ============================================

// Register with file upload
router.post('/register', upload.single('profileImage'), async (req, res) => {
  console.log('=== REGISTER REQUEST RECEIVED ===');
  console.log('Request body:', req.body);
  console.log('Uploaded file:', req.file);
  
  try {
    const { full_name, email, password, phone_number, address, date_of_birth } = req.body;

    // Validation
    if (!full_name || !email || !password) {
      console.log('Validation failed: missing required fields');
      return res.status(400).json({
        success: false,
        message: 'Please provide full_name, email, and password'
      });
    }

    console.log('Checking if user exists...');
    
    // Check existing user
    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
      if (err) {
        console.error('❌ DB Query Error:', err);
        return res.status(500).json({ 
          success: false, 
          message: 'Database error',
          error: err.message 
        });
      }

      console.log('Query results:', results.length, 'users found');

      if (results.length > 0) {
        console.log('User already exists');
        // Delete uploaded file if user exists
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.status(400).json({
          success: false,
          message: 'User already exists with this email'
        });
      }

      try {
        console.log('Hashing password...');
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        console.log('Password hashed successfully');

        // Get profile image path if uploaded
        const profileImagePath = req.file ? `/uploads/profiles/${req.file.filename}` : null;

        console.log('Inserting new user...');
        
        // Insert user with all fields
        const query = `
          INSERT INTO users (full_name, email, password, phone_number, address, date_of_birth, profile_image, status)
          VALUES (?, ?, ?, ?, ?, ?, ?, 'active')
        `;
        
        db.query(
          query,
          [full_name, email, hashedPassword, phone_number || null, address || null, date_of_birth || null, profileImagePath],
          (err, result) => {
            if (err) {
              console.error('❌ Insert Error:', err);
              // Delete uploaded file if database insert fails
              if (req.file) {
                fs.unlinkSync(req.file.path);
              }
              return res.status(500).json({ 
                success: false, 
                message: 'Failed to create user',
                error: err.message 
              });
            }

            console.log('✅ User created with ID:', result.insertId);
            
            const token = generateToken(result.insertId);

            res.status(201).json({
              success: true,
              message: 'User registered successfully',
              token,
              user: { 
                id: result.insertId, 
                full_name, 
                email,
                phone_number,
                address,
                date_of_birth,
                profile_image: profileImagePath,
                status: 'active',
                created_at: new Date()
              }
            });
          }
        );
      } catch (hashError) {
        console.error('❌ Password hashing error:', hashError);
        // Delete uploaded file if hashing fails
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.status(500).json({ 
          success: false, 
          message: 'Error processing password',
          error: hashError.message 
        });
      }
    });
  } catch (error) {
    console.error('❌ Register Error:', error);
    // Delete uploaded file if there's an error
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ 
      success: false, 
      message: 'Server error',
      error: error.message 
    });
  }
});

// Login
router.post('/login', (req, res) => {
  console.log('=== LOGIN REQUEST RECEIVED ===');
  console.log('Request body:', req.body);
  
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
      if (err) {
        console.error('❌ DB Error:', err);
        return res.status(500).json({ 
          success: false, 
          message: 'Database error',
          error: err.message 
        });
      }

      if (results.length === 0) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
      }

      const user = results[0];
      
      try {
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
          return res.status(401).json({
            success: false,
            message: 'Invalid credentials'
          });
        }

        const token = generateToken(user.id);
        console.log('✅ Login successful for:', user.email);

        res.status(200).json({
          success: true,
          message: 'Login successful',
          token,
          user: { 
            id: user.id, 
            full_name: user.full_name, 
            email: user.email,
            phone_number: user.phone_number,
            address: user.address,
            date_of_birth: user.date_of_birth,
            profile_image: user.profile_image,
            status: user.status,
            created_at: user.created_at
          }
        });
      } catch (compareError) {
        console.error('❌ Password compare error:', compareError);
        return res.status(500).json({ 
          success: false, 
          message: 'Error validating password',
          error: compareError.message 
        });
      }
    });
  } catch (error) {
    console.error('❌ Login Error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error',
      error: error.message 
    });
  }
});

// ============================================
// PROFILE MANAGEMENT ROUTES
// ============================================

// GET user profile by ID
router.get('/:id', authenticateToken, (req, res) => {
  console.log('=== GET USER PROFILE REQUEST ===');
  console.log('Requested user ID:', req.params.id);
  console.log('Authenticated user:', req.user);
  
  try {
    const userId = req.params.id;

    // Verify user is accessing their own profile
    if (req.user.id !== parseInt(userId)) {
      console.log('❌ Access denied: User trying to access another user\'s profile');
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied' 
      });
    }

    const query = `
      SELECT 
        id, 
        email, 
        full_name, 
        phone_number, 
        address, 
        date_of_birth, 
        profile_image, 
        status,
        created_at
      FROM users 
      WHERE id = ?
    `;

    db.query(query, [userId], (err, results) => {
      if (err) {
        console.error('❌ Database error:', err);
        return res.status(500).json({ 
          success: false, 
          message: 'Database error',
          error: err.message 
        });
      }

      if (results.length === 0) {
        console.log('❌ User not found');
        return res.status(404).json({ 
          success: false, 
          message: 'User not found' 
        });
      }

      console.log('✅ User profile retrieved successfully');
      res.json({ 
        success: true, 
        user: results[0] 
      });
    });
  } catch (error) {
    console.error('❌ Error fetching user:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error',
      error: error.message 
    });
  }
});

// PUT update user profile
router.put('/:id', authenticateToken, upload.single('profileImage'), (req, res) => {
  console.log('=== UPDATE USER PROFILE REQUEST ===');
  console.log('User ID:', req.params.id);
  console.log('Request body:', req.body);
  console.log('Uploaded file:', req.file);
  
  try {
    const userId = req.params.id;

    // Verify user is updating their own profile
    if (req.user.id !== parseInt(userId)) {
      console.log('❌ Access denied: User trying to update another user\'s profile');
      // Delete uploaded file if access denied
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied' 
      });
    }

    const { full_name, phone_number, address, date_of_birth } = req.body;
    
    // Build update query dynamically
    const updates = [];
    const values = [];

    if (full_name !== undefined) {
      updates.push('full_name = ?');
      values.push(full_name);
      console.log('Updating full_name:', full_name);
    }

    if (phone_number !== undefined) {
      updates.push('phone_number = ?');
      values.push(phone_number);
      console.log('Updating phone_number:', phone_number);
    }

    if (address !== undefined) {
      updates.push('address = ?');
      values.push(address);
      console.log('Updating address:', address);
    }

    if (date_of_birth !== undefined) {
      updates.push('date_of_birth = ?');
      values.push(date_of_birth);
      console.log('Updating date_of_birth:', date_of_birth);
    }

    // Handle profile image upload
    if (req.file) {
      const profileImagePath = `/uploads/profiles/${req.file.filename}`;
      updates.push('profile_image = ?');
      values.push(profileImagePath);
      console.log('Updating profile_image:', profileImagePath);

      // Delete old profile image if exists
      const query = 'SELECT profile_image FROM users WHERE id = ?';
      db.query(query, [userId], (err, results) => {
        if (!err && results.length > 0 && results[0].profile_image) {
          const oldImagePath = path.join(__dirname, '..', results[0].profile_image);
          if (fs.existsSync(oldImagePath)) {
            try {
              fs.unlinkSync(oldImagePath);
              console.log('✅ Old profile image deleted');
            } catch (unlinkErr) {
              console.error('⚠️ Error deleting old image:', unlinkErr);
            }
          }
        }
      });
    }

    if (updates.length === 0) {
      console.log('⚠️ No fields to update');
      return res.status(400).json({ 
        success: false, 
        message: 'No fields to update' 
      });
    }

    values.push(userId);

    const updateQuery = `UPDATE users SET ${updates.join(', ')} WHERE id = ?`;
    
    console.log('Executing update query...');
    
    db.query(updateQuery, values, (err, result) => {
      if (err) {
        console.error('❌ Update error:', err);
        
        // Delete uploaded file if there was an error
        if (req.file) {
          try {
            fs.unlinkSync(req.file.path);
          } catch (unlinkErr) {
            console.error('Error deleting uploaded file:', unlinkErr);
          }
        }

        return res.status(500).json({ 
          success: false, 
          message: 'Failed to update profile',
          error: err.message 
        });
      }

      console.log('✅ Profile updated, fetching updated user data...');

      // Fetch updated user data
      const fetchQuery = `
        SELECT 
          id, 
          email, 
          full_name, 
          phone_number, 
          address, 
          date_of_birth, 
          profile_image, 
          status,
          created_at
        FROM users 
        WHERE id = ?
      `;

      db.query(fetchQuery, [userId], (fetchErr, fetchResults) => {
        if (fetchErr) {
          console.error('❌ Error fetching updated user:', fetchErr);
          return res.status(500).json({ 
            success: false, 
            message: 'Profile updated but failed to fetch updated data',
            error: fetchErr.message 
          });
        }

        console.log('✅ Profile updated successfully');
        res.json({ 
          success: true, 
          message: 'Profile updated successfully',
          user: fetchResults[0]
        });
      });
    });
  } catch (error) {
    console.error('❌ Error updating profile:', error);
    
    // Delete uploaded file if there was an error
    if (req.file) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (unlinkErr) {
        console.error('Error deleting uploaded file:', unlinkErr);
      }
    }

    res.status(500).json({ 
      success: false, 
      message: 'Server error while updating profile',
      error: error.message 
    });
  }
});

// DELETE user profile image
router.delete('/:id/profile-image', authenticateToken, (req, res) => {
  console.log('=== DELETE PROFILE IMAGE REQUEST ===');
  
  try {
    const userId = req.params.id;

    // Verify user is deleting their own profile image
    if (req.user.id !== parseInt(userId)) {
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied' 
      });
    }

    // Get current profile image path
    db.query('SELECT profile_image FROM users WHERE id = ?', [userId], (err, results) => {
      if (err) {
        console.error('❌ Database error:', err);
        return res.status(500).json({ 
          success: false, 
          message: 'Database error',
          error: err.message 
        });
      }

      if (results.length === 0) {
        return res.status(404).json({ 
          success: false, 
          message: 'User not found' 
        });
      }

      const profileImage = results[0].profile_image;

      if (!profileImage) {
        return res.status(400).json({ 
          success: false, 
          message: 'No profile image to delete' 
        });
      }

      // Delete file from filesystem
      const imagePath = path.join(__dirname, '..', profileImage);
      if (fs.existsSync(imagePath)) {
        try {
          fs.unlinkSync(imagePath);
          console.log('✅ Profile image file deleted');
        } catch (unlinkErr) {
          console.error('⚠️ Error deleting file:', unlinkErr);
        }
      }

      // Update database to remove profile image reference
      db.query(
        'UPDATE users SET profile_image = NULL WHERE id = ?',
        [userId],
        (updateErr) => {
          if (updateErr) {
            console.error('❌ Error updating database:', updateErr);
            return res.status(500).json({ 
              success: false, 
              message: 'Failed to update database',
              error: updateErr.message 
            });
          }

          console.log('✅ Profile image deleted successfully');
          res.json({ 
            success: true, 
            message: 'Profile image deleted successfully' 
          });
        }
      );
    });
  } catch (error) {
    console.error('❌ Error deleting profile image:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error',
      error: error.message 
    });
  }
});


// Add these imports at the top
const crypto = require('crypto');

// Add this helper function to generate reset token
const generateResetToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

// POST - Forgot Password (Request Reset)
router.post('/forgot-password', async (req, res) => {
  console.log('=== FORGOT PASSWORD REQUEST ===');
  console.log('Email:', req.body.email);
  
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required'
      });
    }

    // Check if user exists
    db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
      if (err) {
        console.error('❌ DB Error:', err);
        return res.status(500).json({ 
          success: false, 
          message: 'Database error' 
        });
      }

      // Don't reveal if user exists or not (security best practice)
      if (results.length === 0) {
        // Still return success to prevent email enumeration
        return res.json({
          success: true,
          message: 'If that email exists, a reset link has been sent'
        });
      }

      const user = results[0];
      
      // Generate reset token
      const resetToken = generateResetToken();
      const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour from now

      // Store reset token in database
      db.query(
        'UPDATE users SET reset_token = ?, reset_token_expiry = ? WHERE id = ?',
        [resetToken, resetTokenExpiry, user.id],
        (updateErr) => {
          if (updateErr) {
            console.error('❌ Error storing reset token:', updateErr);
            return res.status(500).json({ 
              success: false, 
              message: 'Failed to generate reset token' 
            });
          }

          // In production, send email here with reset link
          // For now, we'll just log it
          const resetLink = `http://localhost:3000/reset-password/${resetToken}`;
          console.log('✅ Password reset link:', resetLink);
          
          // TODO: Send email with nodemailer
          // await sendResetEmail(user.email, resetLink);

          res.json({
            success: true,
            message: 'Password reset link has been sent to your email',
            // Remove this in production! Only for testing
            resetToken: resetToken,
            resetLink: resetLink
          });
        }
      );
    });
  } catch (error) {
    console.error('❌ Forgot password error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// GET - Verify Reset Token
router.get('/verify-reset-token/:token', (req, res) => {
  console.log('=== VERIFY RESET TOKEN ===');
  
  const { token } = req.params;

  db.query(
    'SELECT * FROM users WHERE reset_token = ? AND reset_token_expiry > NOW()',
    [token],
    (err, results) => {
      if (err) {
        console.error('❌ DB Error:', err);
        return res.status(500).json({ 
          success: false, 
          message: 'Database error' 
        });
      }

      if (results.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Invalid or expired reset token'
        });
      }

      res.json({
        success: true,
        message: 'Token is valid'
      });
    }
  );
});

// POST - Reset Password
router.post('/reset-password', async (req, res) => {
  console.log('=== RESET PASSWORD REQUEST ===');
  
  try {
    const { token, password } = req.body;

    if (!token || !password) {
      return res.status(400).json({
        success: false,
        message: 'Token and password are required'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters'
      });
    }

    // Find user with valid token
    db.query(
      'SELECT * FROM users WHERE reset_token = ? AND reset_token_expiry > NOW()',
      [token],
      async (err, results) => {
        if (err) {
          console.error('❌ DB Error:', err);
          return res.status(500).json({ 
            success: false, 
            message: 'Database error' 
          });
        }

        if (results.length === 0) {
          return res.status(400).json({
            success: false,
            message: 'Invalid or expired reset token'
          });
        }

        const user = results[0];

        try {
          // Hash new password
          const salt = await bcrypt.genSalt(10);
          const hashedPassword = await bcrypt.hash(password, salt);

          // Update password and clear reset token
          db.query(
            'UPDATE users SET password = ?, reset_token = NULL, reset_token_expiry = NULL WHERE id = ?',
            [hashedPassword, user.id],
            (updateErr) => {
              if (updateErr) {
                console.error('❌ Error updating password:', updateErr);
                return res.status(500).json({ 
                  success: false, 
                  message: 'Failed to update password' 
                });
              }

              console.log('✅ Password reset successful for user:', user.email);
              res.json({
                success: true,
                message: 'Password has been reset successfully'
              });
            }
          );
        } catch (hashError) {
          console.error('❌ Password hashing error:', hashError);
          return res.status(500).json({ 
            success: false, 
            message: 'Error processing password' 
          });
        }
      }
    );
  } catch (error) {
    console.error('❌ Reset password error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});



module.exports = router;





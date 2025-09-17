const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');
const path = require('path');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = 'your_jwt_secret_key'; // In production, use environment variables

// Database connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'rudra744', // Add your MySQL password here
  database: 'rimiweb'
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL database');
  
  // Create users table if it doesn't exist
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  
  db.query(createTableQuery, (err) => {
    if (err) {
      console.error('Error creating users table:', err);
    } else {
      console.log('Users table ready');
    }
  });
  
  // Create orders table if it doesn't exist
  const createOrdersTableQuery = `
    CREATE TABLE IF NOT EXISTS orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      order_id VARCHAR(20) NOT NULL UNIQUE,
      user_id INT,
      first_name VARCHAR(100) NOT NULL,
      last_name VARCHAR(100) NOT NULL,
      email VARCHAR(100) NOT NULL,
      phone VARCHAR(20) NOT NULL,
      address VARCHAR(255) NOT NULL,
      city VARCHAR(100) NOT NULL,
      state VARCHAR(100) NOT NULL,
      postal_code VARCHAR(20) NOT NULL,
      is_billing_same BOOLEAN DEFAULT TRUE,
      billing_first_name VARCHAR(100),
      billing_last_name VARCHAR(100),
      billing_address VARCHAR(255),
      billing_city VARCHAR(100),
      billing_state VARCHAR(100),
      billing_postal_code VARCHAR(20),
      payment_method VARCHAR(50) NOT NULL,
      subtotal DECIMAL(10, 2) NOT NULL,
      shipping DECIMAL(10, 2) NOT NULL,
      tax DECIMAL(10, 2) NOT NULL,
      total DECIMAL(10, 2) NOT NULL,
      order_items JSON,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    )
  `;
  
  db.query(createOrdersTableQuery, (err) => {
    if (err) {
      console.error('Error creating orders table:', err);
    } else {
      console.log('Orders table ready');
    }
  });
});

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// CORS configuration - place before routes
app.use(cors({
  origin: ['http://localhost:5503', 'http://127.0.0.1:5503', 'http://localhost:3001'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Serve static files
app.use(express.static(path.join(__dirname, '../')));

// Registration endpoint
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Validate input
    if (!name || !email || !password) {
      console.error('Validation error: Missing fields');
      return res.status(400).json({ error: 'All fields are required' });
    }
    
    // Check if user already exists
    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
      if (err) {
        console.error('Database error during user check:', err);
        return res.status(500).json({ error: 'Server error' });
      }
      
      if (results.length > 0) {
        console.error('Registration error: Email already registered');
        return res.status(400).json({ error: 'Email already registered' });
      }
      
      try {
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Insert new user
        db.query(
          'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
          [name, email, hashedPassword],
          (err, result) => {
            if (err) {
              console.error('Error registering user:', err);
              return res.status(500).json({ error: 'Failed to register user' });
            }
            
            // Send a successful response with user data
            return res.status(201).json({ 
              message: 'User registered successfully',
              user: {
                id: result.insertId,
                name: name,
                email: email
              }
            });
          }
        );
      } catch (hashError) {
        console.error('Password hashing error:', hashError);
        return res.status(500).json({ error: 'Server error during password processing' });
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ error: 'Server error' });
  }
});

// Login endpoint
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Validate input
    if (!email || !password) {
      console.error('Validation error: Missing email or password');
      return res.status(400).json({ error: 'Email and password are required' });
    }
    
    // Find user by email
    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
      if (err) {
        console.error('Database error during login:', err);
        return res.status(500).json({ error: 'Server error' });
      }
      
      if (results.length === 0) {
        console.error('Login error: User not found for email:', email);
        return res.status(401).json({ error: 'Invalid email or password' });
      }
      
      const user = results[0];
      
      // Add debug logging
      console.log('Login attempt for user:', email);
      
      // Compare passwords
      try {
        const passwordMatch = await bcrypt.compare(password, user.password);
        
        console.log('Password comparison result:', passwordMatch);
        
        if (!passwordMatch) {
          console.error('Login error: Password mismatch for user:', email);
          return res.status(401).json({ error: 'Invalid email or password' });
        }
        
        // Create JWT token
        const token = jwt.sign(
          { userId: user.id, email: user.email },
          JWT_SECRET,
          { expiresIn: '24h' }
        );
        
        // Set cookie
        // Set cookie
        res.cookie('token', token, {
          httpOnly: true,
          maxAge: 24 * 60 * 60 * 1000, // 24 hours
          sameSite: 'none', // Change from 'lax' to 'none' for cross-site requests
          secure: process.env.NODE_ENV === 'production', // Only require secure in production
          path: '/'
        });
        
        // Send response
        // In your login endpoint, after setting the cookie
        res.json({
          message: 'Login successful',
          token: token, // Add this line to include the token in the response
          user: {
            id: user.id,
            name: user.name,
            email: user.email
          }
        });
      } catch (bcryptError) {
        console.error('Bcrypt comparison error:', bcryptError);
        return res.status(500).json({ error: 'Server error during password verification' });
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Verify token middleware
const verifyToken = (req, res, next) => {
  // Debug logging
  console.log('Cookies received:', req.cookies);
  console.log('Authorization header:', req.headers.authorization);
  
  // Check for token in cookies
  let token = req.cookies.token;
  
  // If not in cookies, check Authorization header
  if (!token && req.headers.authorization) {
    const authHeader = req.headers.authorization;
    if (authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    }
  }
  
  if (!token) {
    console.log('No token found in request');
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    console.log('Token verified successfully for user:', decoded.userId);
    next();
  } catch (error) {
    console.log('Token verification failed:', error.message);
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Protected route example
app.get('/api/profile', verifyToken, (req, res) => {
  db.query('SELECT id, name, email FROM users WHERE id = ?', [req.user.userId], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Server error' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({ user: results[0] });
  });
});

// Logout endpoint
app.post('/api/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out successfully' });
});

// Serve the login page
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../login.html'));
});

// Root route handler - redirect to login
app.get('/', (req, res) => {
  res.redirect('/login');
});

// Add error handling middleware - only define once
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.post('/api/update-password', verifyToken, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user.userId;
    
    // Validate input
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Current password and new password are required' });
    }
    
    // Get user from database
    db.query('SELECT * FROM users WHERE id = ?', [userId], async (err, results) => {
      if (err) {
        console.error('Database error during password update:', err);
        return res.status(500).json({ error: 'Server error' });
      }
      
      if (results.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      const user = results[0];
      
      // Verify current password
      const passwordMatch = await bcrypt.compare(currentPassword, user.password);
      
      if (!passwordMatch) {
        return res.status(401).json({ error: 'Current password is incorrect' });
      }
      
      // Hash new password
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      
      // Update password in database
      db.query(
        'UPDATE users SET password = ? WHERE id = ?',
        [hashedPassword, userId],
        (updateErr) => {
          if (updateErr) {
            console.error('Error updating password:', updateErr);
            return res.status(500).json({ error: 'Failed to update password' });
          }
          
          return res.status(200).json({ message: 'Password updated successfully' });
        }
      );
    });
  } catch (error) {
    console.error('Password update error:', error);
    return res.status(500).json({ error: 'Server error' });
  }
});

// Process order endpoint
app.post('/api/process-order', (req, res) => {
  try {
    const {
      firstName, lastName, email, phone, address, city, state, postalCode,
      isBillingSame, billingFirstName, billingLastName, billingAddress,
      billingCity, billingState, billingPostalCode, paymentMethod,
      subtotal, shipping, tax, total, orderItems
    } = req.body;
    
    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !address || !city || !state || !postalCode || !paymentMethod) {
      return res.status(400).json({ error: 'All shipping fields are required' });
    }
    
    // Generate unique order ID (ORD + 8 random digits)
    const generateOrderId = () => {
      const randomDigits = Math.floor(10000000 + Math.random() * 90000000);
      return `ORD${randomDigits}`;
    };
    
    const orderId = generateOrderId();
    
    // Get user ID if logged in (optional)
    let userId = null;
    if (req.cookies.token) {
      try {
        const decoded = jwt.verify(req.cookies.token, JWT_SECRET);
        userId = decoded.userId;
      } catch (err) {
        console.log('Token verification failed, proceeding as guest');
      }
    }
    
    // Insert order information
    const query = `
      INSERT INTO orders (
        order_id, user_id, first_name, last_name, email, phone, address, city, state, postal_code,
        is_billing_same, billing_first_name, billing_last_name, billing_address,
        billing_city, billing_state, billing_postal_code, payment_method, 
        subtotal, shipping, tax, total, order_items
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    db.query(
      query,
      [
        orderId, userId, firstName, lastName, email, phone, address, city, state, postalCode,
        isBillingSame, billingFirstName, billingLastName, billingAddress,
        billingCity, billingState, billingPostalCode, paymentMethod,
        subtotal, shipping, tax, total, JSON.stringify(orderItems)
      ],
      (err, result) => {
        if (err) {
          console.error('Error saving order information:', err);
          return res.status(500).json({ error: 'Failed to save order information' });
        }
        
        return res.status(201).json({ 
          message: 'Order placed successfully',
          orderId: orderId,
          orderDetails: {
            firstName, lastName, email, phone, address, city, state, postalCode,
            paymentMethod, orderItems, total
          }
        });
      }
    );
  } catch (error) {
    console.error('Order processing error:', error);
    return res.status(500).json({ error: 'Server error' });
  }
});

// THEN have the app.listen call after all routes are defined
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
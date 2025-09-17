document.addEventListener('DOMContentLoaded', function() {
    const toggleBtn = document.getElementById('toggle-btn');
    const toggleText = document.getElementById('toggle-text');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    
    // Get form elements
    const loginFormElement = document.getElementById('login-form-element');
    const signupFormElement = document.getElementById('signup-form-element');
    const loginEmailInput = document.getElementById('login-email');
    const loginPasswordInput = document.getElementById('login-password');
    const signupNameInput = document.getElementById('signup-name');
    const signupEmailInput = document.getElementById('signup-email');
    const signupPasswordInput = document.getElementById('signup-password');
    
    let isLoginVisible = true;
    
    // Toggle between login and signup forms
    toggleBtn.addEventListener('click', function() {
        if (isLoginVisible) {
            // Switch to signup
            loginForm.style.transform = 'translateX(-100%)';
            loginForm.style.opacity = '0';
            signupForm.style.transform = 'translateX(0)';
            signupForm.style.opacity = '1';
            toggleText.textContent = 'Login';
            
            // Update form titles
            document.querySelector('.text-accent h2').textContent = 'Create Account';
            document.querySelector('.text-accent p').textContent = 'Enter your details to create a new account';
        } else {
            // Switch to login
            loginForm.style.transform = 'translateX(0)';
            loginForm.style.opacity = '1';
            signupForm.style.transform = 'translateX(100%)';
            signupForm.style.opacity = '0';
            toggleText.textContent = 'Sign Up';
            
            // Update form titles
            document.querySelector('.text-accent h2').textContent = 'Welcome Back!';
            document.querySelector('.text-accent p').textContent = 'Enter your personal details to use all site features';
        }
        
        isLoginVisible = !isLoginVisible;
    });
    
    // Handle signup form submission
    signupFormElement.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = signupNameInput.value.trim();
        const email = signupEmailInput.value.trim();
        const password = signupPasswordInput.value.trim();
        
        // Validate inputs
        if (!name) {
            showAlert('Please enter your name', 'error');
            return;
        }
        
        if (!email || !isValidEmail(email)) {
            showAlert('Please enter a valid email address', 'error');
            return;
        }
        
        if (!password || password.length < 6) {
            showAlert('Password must be at least 6 characters long', 'error');
            return;
        }
        
        // Show loading message
        showAlert('Creating your account...', 'info');
        
        // Send registration request with better error handling
        // Update the registration endpoint URL
        fetch('http://localhost:3001/api/register', {  // Changed from 3000 to 3001
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ name, email, password }),
            credentials: 'include'
        })
        .then(response => {
            // Ensure response is JSON
            return response.json().then(data => {
                if (!response.ok) {
                    throw new Error(data.error || 'Registration failed');
                }
                return data;
            });
        })
        .then(data => {
            // Remove loading message
            const loadingAlert = document.getElementById('loading-alert');
            if (loadingAlert) loadingAlert.remove();
            
            // Show success message
            showAlert(data.message || 'Account created successfully!', 'success');
            
            // Store user data if available
            if (data.user) {
                localStorage.setItem('user', JSON.stringify(data.user));
            }
            
            // Clear form
            signupNameInput.value = '';
            signupEmailInput.value = '';
            signupPasswordInput.value = '';
            
            // Switch to login form after delay
            setTimeout(() => {
                toggleBtn.click();
            }, 1500);
        })
        .catch(error => {
            // Remove loading message
            const loadingAlert = document.getElementById('loading-alert');
            if (loadingAlert) loadingAlert.remove();
            
            console.error('Registration error:', error);
            showAlert(error.message || 'Registration failed. Please try again.', 'error');
        });
    });
    
    // Handle login form submission
    loginFormElement.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const email = loginEmailInput.value.trim();
        const password = loginPasswordInput.value.trim();
        
        // Validate inputs
        if (!email || !isValidEmail(email)) {
            showAlert('Please enter a valid email address', 'error');
            return;
        }
        
        if (!password) {
            showAlert('Please enter your password', 'error');
            return;
        }
        
        // Show loading message
        showAlert('Logging in...', 'info');
        
        console.log('Attempting login with:', { email, passwordLength: password.length });
        
        // Send login request
        fetch('http://localhost:3001/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ email, password }),
            credentials: 'include'
        })
        .then(response => {
            console.log('Login response status:', response.status);
            // Ensure response is JSON
            return response.json().then(data => {
                if (!response.ok) {
                    throw new Error(data.error || 'Login failed');
                }
                return data;
            });
        })
        .then(data => {
            // Remove loading message
            const loadingAlert = document.getElementById('loading-alert');
            if (loadingAlert) loadingAlert.remove();
            
            // Show success message
            showAlert(data.message || 'Login successful!', 'success');
            
            // Store user data in localStorage (but not the token)
            if (data.user) {
                localStorage.setItem('user', JSON.stringify(data.user));
            }
            
            // Redirect to index page
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        })
        .catch(error => {
            // Remove loading message
            const loadingAlert = document.getElementById('loading-alert');
            if (loadingAlert) loadingAlert.remove();
            
            console.error('Login error:', error);
            showAlert(error.message || 'Login failed. Please try again.', 'error');
        });
    });
    
    // Helper function to validate email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Helper function to show alerts
    function showAlert(message, type) {
        // Remove existing alerts
        const existingAlerts = document.querySelectorAll('.alert-message');
        existingAlerts.forEach(alert => alert.remove());
        
        // Create alert element
        const alertDiv = document.createElement('div');
        alertDiv.className = `fixed top-4 right-4 p-4 rounded-lg ${
            type === 'error' ? 'bg-red-500' : 
            type === 'success' ? 'bg-green-500' : 
            'bg-blue-500'
        } text-white alert-message z-50`;
        
        alertDiv.textContent = message;
        
        // Add ID for loading alerts
        if (type === 'info') {
            alertDiv.id = 'loading-alert';
        }
        
        // Add to document
        document.body.appendChild(alertDiv);
        
        // Auto-remove non-loading alerts after delay
        if (type !== 'info') {
            setTimeout(() => {
                alertDiv.remove();
            }, 3000);
        }
    }
});
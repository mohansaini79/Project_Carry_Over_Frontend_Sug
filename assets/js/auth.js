/**
 * Authentication Handler
 * Manages user login, logout, and session
 */

// Check if user is authenticated
function isAuthenticated() {
    return localStorage.getItem('studentToken') !== null;
}

// Get current user data
function getCurrentUser() {
    const userData = localStorage.getItem('studentData');
    return userData ? JSON.parse(userData) : null;
}

// Login function (UPDATED for 11-digit roll number)
function login(rollNumber, password) {
    return new Promise((resolve, reject) => {
        // Simulate API call
        setTimeout(() => {
            // Validate 11-digit roll number
            if (!/^\d{11}$/.test(rollNumber)) {
                reject({ success: false, message: 'Roll number must be exactly 11 digits' });
                return;
            }
            
            // Check if user exists in registered users
            const registeredUser = localStorage.getItem('registeredUser_' + rollNumber);
            
            if (registeredUser) {
                const userData = JSON.parse(registeredUser);
                
                // In production, password should be hashed and verified on backend
                if (userData.password === password) {
                    // Generate token
                    const token = 'token_' + Date.now() + '_' + Math.random().toString(36);
                    
                    // Store authentication data
                    localStorage.setItem('studentToken', token);
                    localStorage.setItem('studentData', JSON.stringify({
                        rollNumber: userData.rollNumber,
                        enrollmentNo: userData.enrollmentNo || 'N/A',
                        name: userData.fullName,
                        course: userData.course,
                        email: userData.email,
                        mobile: userData.mobile
                    }));
                    
                    resolve({ success: true, message: 'Login successful!' });
                } else {
                    reject({ success: false, message: 'Invalid password' });
                }
            } else {
                reject({ success: false, message: 'Roll number not found. Please register first.' });
            }
        }, 1000);
    });
}

// Logout function
function logout() {
    localStorage.removeItem('studentToken');
    localStorage.removeItem('studentData');
    window.location.href = 'login.html';
}

// Register function
function register(formData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const rollNumber = formData.rollNumber;
            
            // Validate 11-digit roll number
            if (!/^\d{11}$/.test(rollNumber)) {
                reject({ success: false, message: 'Roll number must be exactly 11 digits' });
                return;
            }
            
            // Check if user already exists
            if (localStorage.getItem('registeredUser_' + rollNumber)) {
                reject({ success: false, message: 'This roll number is already registered' });
                return;
            }
            
            // Store user data
            localStorage.setItem('registeredUser_' + rollNumber, JSON.stringify(formData));
            
            resolve({ success: true, message: 'Registration successful!' });
        }, 1000);
    });
}

// Protect page - redirect to login if not authenticated
function protectPage() {
    if (!isAuthenticated()) {
        window.location.href = 'login.html';
    }
}

// Auto logout after inactivity (30 minutes)
let inactivityTimer;

function resetInactivityTimer() {
    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(() => {
        if (isAuthenticated()) {
            if (typeof showToast !== 'undefined') {
                showToast('Session expired due to inactivity', 'warning');
            }
            setTimeout(logout, 2000);
        }
    }, 30 * 60 * 1000); // 30 minutes
}

// Track user activity
if (isAuthenticated()) {
    ['mousedown', 'keydown', 'scroll', 'touchstart'].forEach(event => {
        document.addEventListener(event, resetInactivityTimer, true);
    });
    resetInactivityTimer();
}

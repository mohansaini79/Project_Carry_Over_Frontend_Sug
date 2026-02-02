/**
 * Faculty Authentication Handler
 * Manages faculty login, logout, and session
 */

// Check if faculty is authenticated
function isFacultyAuthenticated() {
    return localStorage.getItem('facultyToken') !== null;
}

// Get current faculty data
function getCurrentFaculty() {
    const facultyData = localStorage.getItem('facultyData');
    return facultyData ? JSON.parse(facultyData) : null;
}

// Faculty login function
function facultyLogin(facultyId, password, role) {
    return new Promise((resolve, reject) => {
        // Simulate API call
        setTimeout(() => {
            // Demo credentials
            const validCredentials = {
                'FAC001': { 
                    password: 'admin123', 
                    name: 'Dr. Rajesh Kumar', 
                    role: 'Faculty', 
                    department: 'CSE',
                    email: 'rajesh.kumar@shobhituniversity.ac.in',
                    mobile: '+91 98765 43210'
                },
                'FAC002': { 
                    password: 'admin123', 
                    name: 'Prof. Anita Sharma', 
                    role: 'Coordinator', 
                    department: 'CSE',
                    email: 'anita.sharma@shobhituniversity.ac.in',
                    mobile: '+91 98765 43211'
                },
                'HOD001': { 
                    password: 'admin123', 
                    name: 'Dr. Suresh Verma', 
                    role: 'HOD', 
                    department: 'CSE',
                    email: 'suresh.verma@shobhituniversity.ac.in',
                    mobile: '+91 98765 43212'
                }
            };
            
            if (validCredentials[facultyId] && validCredentials[facultyId].password === password) {
                // Generate token
                const token = 'faculty_token_' + Date.now() + '_' + Math.random().toString(36);
                
                // Store authentication data
                localStorage.setItem('facultyToken', token);
                localStorage.setItem('facultyData', JSON.stringify({
                    facultyId: facultyId,
                    name: validCredentials[facultyId].name,
                    role: role || validCredentials[facultyId].role,
                    department: validCredentials[facultyId].department,
                    email: validCredentials[facultyId].email,
                    mobile: validCredentials[facultyId].mobile,
                    loginTime: new Date().toISOString()
                }));
                
                // Log activity
                logFacultyActivity('login', 'Logged in to Faculty Portal');
                
                resolve({ success: true, message: 'Login successful!' });
            } else {
                reject({ success: false, message: 'Invalid Faculty ID or Password' });
            }
        }, 1000);
    });
}

// Faculty logout function
function facultyLogout() {
    // Log activity before logout
    logFacultyActivity('logout', 'Logged out from Faculty Portal');
    
    localStorage.removeItem('facultyToken');
    localStorage.removeItem('facultyData');
    window.location.href = 'faculty-login.html';
}

// Protect faculty pages - redirect to login if not authenticated
function protectFacultyPage() {
    if (!isFacultyAuthenticated()) {
        window.location.href = 'faculty-login.html';
    }
}

// Check role permissions
function hasPermission(requiredRole) {
    const faculty = getCurrentFaculty();
    if (!faculty) return false;
    
    const roleHierarchy = {
        'HOD': 3,
        'Coordinator': 2,
        'Faculty': 1
    };
    
    const userLevel = roleHierarchy[faculty.role] || 0;
    const requiredLevel = roleHierarchy[requiredRole] || 0;
    
    return userLevel >= requiredLevel;
}

// Log faculty activity
function logFacultyActivity(action, description) {
    const faculty = getCurrentFaculty();
    if (!faculty) return;
    
    // Get existing activities
    const activities = JSON.parse(localStorage.getItem('facultyActivities') || '[]');
    
    // Add new activity
    activities.unshift({
        facultyId: faculty.facultyId,
        facultyName: faculty.name,
        action: action,
        description: description,
        timestamp: new Date().toISOString(),
        ip: '192.168.1.100' // In production, get actual IP
    });
    
    // Keep only last 50 activities
    if (activities.length > 50) {
        activities.pop();
    }
    
    // Save back to localStorage
    localStorage.setItem('facultyActivities', JSON.stringify(activities));
}

// Get faculty activities
function getFacultyActivities(limit = 10) {
    const activities = JSON.parse(localStorage.getItem('facultyActivities') || '[]');
    return activities.slice(0, limit);
}

// Auto logout after inactivity (30 minutes)
let facultyInactivityTimer;

function resetFacultyInactivityTimer() {
    clearTimeout(facultyInactivityTimer);
    facultyInactivityTimer = setTimeout(() => {
        if (isFacultyAuthenticated()) {
            if (typeof showToast !== 'undefined') {
                showToast('Session expired due to inactivity', 'warning');
            }
            setTimeout(facultyLogout, 2000);
        }
    }, 30 * 60 * 1000); // 30 minutes
}

// Track faculty activity
if (isFacultyAuthenticated()) {
    ['mousedown', 'keydown', 'scroll', 'touchstart'].forEach(event => {
        document.addEventListener(event, resetFacultyInactivityTimer, true);
    });
    resetFacultyInactivityTimer();
}

// Session validation (check if token is still valid)
function validateFacultySession() {
    const token = localStorage.getItem('facultyToken');
    const facultyData = localStorage.getItem('facultyData');
    
    if (!token || !facultyData) {
        return false;
    }
    
    // In production, validate with backend
    // For now, check if session is within 24 hours
    const faculty = JSON.parse(facultyData);
    if (faculty.loginTime) {
        const loginTime = new Date(faculty.loginTime);
        const now = new Date();
        const hoursSinceLogin = (now - loginTime) / (1000 * 60 * 60);
        
        if (hoursSinceLogin > 24) {
            // Session expired
            facultyLogout();
            return false;
        }
    }
    
    return true;
}

// Update faculty profile
function updateFacultyProfile(updates) {
    return new Promise((resolve, reject) => {
        const faculty = getCurrentFaculty();
        if (!faculty) {
            reject({ success: false, message: 'Not authenticated' });
            return;
        }
        
        // Simulate API call
        setTimeout(() => {
            const updatedFaculty = { ...faculty, ...updates };
            localStorage.setItem('facultyData', JSON.stringify(updatedFaculty));
            
            logFacultyActivity('profile_update', 'Updated profile information');
            
            resolve({ success: true, message: 'Profile updated successfully' });
        }, 1000);
    });
}

// Change faculty password
function changeFacultyPassword(currentPassword, newPassword) {
    return new Promise((resolve, reject) => {
        const faculty = getCurrentFaculty();
        if (!faculty) {
            reject({ success: false, message: 'Not authenticated' });
            return;
        }
        
        // Simulate API call
        setTimeout(() => {
            // In production, verify current password with backend
            if (currentPassword === 'admin123') { // Demo validation
                logFacultyActivity('password_change', 'Changed password');
                resolve({ success: true, message: 'Password changed successfully' });
            } else {
                reject({ success: false, message: 'Current password is incorrect' });
            }
        }, 1000);
    });
}

// Get faculty permissions
function getFacultyPermissions() {
    const faculty = getCurrentFaculty();
    if (!faculty) return {};
    
    const permissions = {
        'HOD': {
            canApprove: true,
            canReject: true,
            canEdit: true,
            canDelete: true,
            canManageFaculty: true,
            canGenerateReports: true,
            canConfigureSystem: true,
            canBulkApprove: true
        },
        'Coordinator': {
            canApprove: true,
            canReject: true,
            canEdit: true,
            canDelete: false,
            canManageFaculty: false,
            canGenerateReports: true,
            canConfigureSystem: false,
            canBulkApprove: true
        },
        'Faculty': {
            canApprove: false,
            canReject: false,
            canEdit: false,
            canDelete: false,
            canManageFaculty: false,
            canGenerateReports: false,
            canConfigureSystem: false,
            canBulkApprove: false
        }
    };
    
    return permissions[faculty.role] || permissions['Faculty'];
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isFacultyAuthenticated,
        getCurrentFaculty,
        facultyLogin,
        facultyLogout,
        protectFacultyPage,
        hasPermission,
        logFacultyActivity,
        getFacultyActivities,
        validateFacultySession,
        updateFacultyProfile,
        changeFacultyPassword,
        getFacultyPermissions
    };
}

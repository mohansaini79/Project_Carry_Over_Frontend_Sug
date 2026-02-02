/**
 * Form Validation Utilities
 * Client-side validation for all forms
 */

// Validate email
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Validate mobile number (10 digits)
function validateMobile(mobile) {
    const regex = /^[6-9]\d{9}$/;
    return regex.test(mobile);
}

// Validate roll number (11 digits) - UPDATED
function validateRollNumber(rollNumber) {
    const regex = /^\d{11}$/;
    return regex.test(rollNumber);
}

// Validate name (only letters and spaces)
function validateName(name) {
    const regex = /^[A-Z\s]+$/;
    return regex.test(name);
}

// Validate date (not future date for DOB)
function validateDateOfBirth(date) {
    const selectedDate = new Date(date);
    const today = new Date();
    const minAge = new Date(today.getFullYear() - 15, today.getMonth(), today.getDate());
    const maxAge = new Date(today.getFullYear() - 60, today.getMonth(), today.getDate());
    
    return selectedDate <= minAge && selectedDate >= maxAge;
}

// Validate file upload
function validateFile(file, allowedTypes, maxSize) {
    // Check file type
    if (!allowedTypes.includes(file.type)) {
        return { valid: false, message: 'Invalid file type. Allowed: ' + allowedTypes.join(', ') };
    }
    
    // Check file size (in bytes)
    if (file.size > maxSize) {
        const maxSizeMB = (maxSize / (1024 * 1024)).toFixed(1);
        return { valid: false, message: `File size should not exceed ${maxSizeMB}MB` };
    }
    
    return { valid: true, message: 'File is valid' };
}

// Real-time validation for input fields
function setupRealtimeValidation(inputElement, validationFunction, errorMessage) {
    inputElement.addEventListener('blur', function() {
        const value = this.value.trim();
        if (value && !validationFunction(value)) {
            this.classList.add('border-red-500');
            showFieldError(this, errorMessage);
        } else {
            this.classList.remove('border-red-500');
            this.classList.add('border-green-500');
            hideFieldError(this);
        }
    });
    
    inputElement.addEventListener('focus', function() {
        this.classList.remove('border-red-500', 'border-green-500');
        hideFieldError(this);
    });
}

// Show field error
function showFieldError(inputElement, message) {
    // Remove existing error
    hideFieldError(inputElement);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'text-red-600 text-sm mt-1 field-error';
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle mr-1"></i>${message}`;
    inputElement.parentElement.appendChild(errorDiv);
}

// Hide field error
function hideFieldError(inputElement) {
    const existingError = inputElement.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

// Form submit validation
function validateForm(formElement) {
    let isValid = true;
    const inputs = formElement.querySelectorAll('input[required], select[required], textarea[required]');
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('border-red-500');
            isValid = false;
        } else {
            input.classList.remove('border-red-500');
        }
    });
    
    return isValid;
}

// Sanitize input (prevent XSS)
function sanitizeInput(input) {
    const div = document.createElement('div');
    div.textContent = input;
    return div.innerHTML;
}

// Format roll number (add spaces for readability)
function formatRollNumber(rollNumber) {
    // Format 11 digits: XXX XXX XXX XX
    return rollNumber.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1 $2 $3 $4');
}

// Auto-save form data
function enableAutoSave(formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('change', () => {
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            saveFormData(formId, data);
            
            // Show auto-save indicator
            showAutoSaveIndicator();
        });
    });
    
    // Load saved data on page load
    const savedData = loadFormData(formId);
    if (savedData) {
        Object.keys(savedData).forEach(key => {
            const input = form.querySelector(`[name="${key}"]`);
            if (input && input.type !== 'file') {
                input.value = savedData[key];
            }
        });
        if (typeof showToast !== 'undefined') {
            showToast('Form data restored from auto-save', 'info', 3000);
        }
    }
}

// Show auto-save indicator
function showAutoSaveIndicator() {
    let indicator = document.getElementById('autoSaveIndicator');
    if (!indicator) {
        indicator = document.createElement('div');
        indicator.id = 'autoSaveIndicator';
        indicator.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg text-sm z-50';
        indicator.innerHTML = '<i class="fas fa-check mr-2"></i>Auto-saved';
        document.body.appendChild(indicator);
    }
    
    indicator.style.display = 'block';
    indicator.style.animation = 'fadeIn 0.3s ease-out';
    
    setTimeout(() => {
        indicator.style.animation = 'fadeOut 0.3s ease-in';
        setTimeout(() => {
            indicator.style.display = 'none';
        }, 300);
    }, 2000);
}

// Session storage helpers
function saveFormData(formId, data) {
    sessionStorage.setItem('form_' + formId, JSON.stringify(data));
}

function loadFormData(formId) {
    const data = sessionStorage.getItem('form_' + formId);
    return data ? JSON.parse(data) : null;
}

function clearFormData(formId) {
    sessionStorage.removeItem('form_' + formId);
}

// Initialize validation on page load
document.addEventListener('DOMContentLoaded', function() {
    // Email validation
    document.querySelectorAll('input[type="email"]').forEach(input => {
        setupRealtimeValidation(input, validateEmail, 'Please enter a valid email address');
    });
    
    // Mobile validation
    document.querySelectorAll('input[type="tel"]').forEach(input => {
        setupRealtimeValidation(input, validateMobile, 'Please enter a valid 10-digit mobile number');
    });
    
    // Roll number validation (11 digits) - UPDATED
    document.querySelectorAll('input[name="rollNumber"], input#rollNo').forEach(input => {
        setupRealtimeValidation(input, validateRollNumber, 'Please enter a valid 11-digit roll number');
        
        // Restrict input to numbers only
        input.addEventListener('input', function(e) {
            this.value = this.value.replace(/[^0-9]/g, '');
            if (this.value.length > 11) {
                this.value = this.value.slice(0, 11);
            }
        });
    });
});

/**
 * Toast Notification System
 * Usage: showToast(message, type, duration)
 * Types: 'success', 'error', 'warning', 'info'
 */

function showToast(message, type = 'info', duration = 5000) {
    // Create toast container if it doesn't exist
    let toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toastContainer';
        toastContainer.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 9999;';
        document.body.appendChild(toastContainer);
    }

    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    // Icon based on type
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };

    toast.innerHTML = `
        <i class="fas ${icons[type]} toast-icon"></i>
        <div class="flex-1">
            <p class="font-semibold">${getToastTitle(type)}</p>
            <p class="text-sm opacity-90">${message}</p>
        </div>
        <i class="fas fa-times toast-close" onclick="this.parentElement.remove()"></i>
    `;

    // Add to container
    toastContainer.appendChild(toast);

    // Auto remove after duration
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.animation = 'fadeOut 0.4s ease-in';
            setTimeout(() => toast.remove(), 400);
        }
    }, duration);

    // Play sound effect (optional)
    playToastSound(type);
}

function getToastTitle(type) {
    const titles = {
        success: 'Success!',
        error: 'Error!',
        warning: 'Warning!',
        info: 'Information'
    };
    return titles[type] || 'Notification';
}

function playToastSound(type) {
    // Optional: Add sound effects
    // Uncomment below to enable sound
    /*
    const audio = new Audio();
    const sounds = {
        success: 'success.mp3',
        error: 'error.mp3',
        warning: 'warning.mp3',
        info: 'info.mp3'
    };
    audio.src = `/assets/sounds/${sounds[type]}`;
    audio.volume = 0.3;
    audio.play().catch(() => {}); // Ignore if sound fails
    */
}

// Shorthand functions
function showSuccess(message, duration) {
    showToast(message, 'success', duration);
}

function showError(message, duration) {
    showToast(message, 'error', duration);
}

function showWarning(message, duration) {
    showToast(message, 'warning', duration);
}

function showInfo(message, duration) {
    showToast(message, 'info', duration);
}

// Progress toast for long operations
function showProgressToast(message, progressPercent = 0) {
    const toastId = 'progress-toast-' + Date.now();
    
    let toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toastContainer';
        toastContainer.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 9999;';
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.id = toastId;
    toast.className = 'toast toast-info';
    toast.style.animation = 'slideInRight 0.4s ease-out';
    
    toast.innerHTML = `
        <i class="fas fa-spinner fa-spin toast-icon"></i>
        <div class="flex-1">
            <p class="font-semibold">Processing...</p>
            <p class="text-sm opacity-90">${message}</p>
            <div class="w-full bg-white bg-opacity-30 rounded-full h-2 mt-2">
                <div class="bg-white h-2 rounded-full transition-all duration-300" style="width: ${progressPercent}%"></div>
            </div>
        </div>
    `;

    toastContainer.appendChild(toast);
    return toastId;
}

function updateProgressToast(toastId, message, progressPercent) {
    const toast = document.getElementById(toastId);
    if (toast) {
        const progressBar = toast.querySelector('.bg-white.h-2');
        const messageEl = toast.querySelector('.text-sm');
        if (progressBar) progressBar.style.width = progressPercent + '%';
        if (messageEl) messageEl.textContent = message;
    }
}

function closeProgressToast(toastId, finalMessage, type = 'success') {
    const toast = document.getElementById(toastId);
    if (toast) {
        toast.remove();
    }
    if (finalMessage) {
        showToast(finalMessage, type);
    }
}

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showToast,
        showSuccess,
        showError,
        showWarning,
        showInfo,
        showProgressToast,
        updateProgressToast,
        closeProgressToast
    };
}

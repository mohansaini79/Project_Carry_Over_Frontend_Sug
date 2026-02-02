
        document.getElementById('rollNumber').addEventListener('input', function(e) {
            this.value = this.value.replace(/[^0-9]/g, '');
            if (this.value.length > 11) {
                this.value = this.value.slice(0, 11);
            }
        });

        // Toggle Password Visibility
        document.getElementById('togglePassword').addEventListener('click', function() {
            const passwordField = document.getElementById('password');
            const eyeIcon = document.getElementById('eyeIcon');
            
            if (passwordField.type === 'password') {
                passwordField.type = 'text';
                eyeIcon.classList.remove('fa-eye');
                eyeIcon.classList.add('fa-eye-slash');
            } else {
                passwordField.type = 'password';
                eyeIcon.classList.remove('fa-eye-slash');
                eyeIcon.classList.add('fa-eye');
            }
        });

        // Login Form Submission
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const rollNumber = document.getElementById('rollNumber').value;
            const password = document.getElementById('password').value;
            const messageDiv = document.getElementById('message');
            
            // Validate Roll Number Format (11 digits)
            if (!/^\d{11}$/.test(rollNumber)) {
                showMessage('Please enter a valid 11-digit roll number', 'error');
                return;
            }
            
            // Simulate login (Replace with actual API call)
            const button = document.querySelector('button[type="submit"]');
            button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Logging in...';
            button.disabled = true;
            
            setTimeout(() => {
                // Store login data
                localStorage.setItem('studentToken', 'demo_token_' + Date.now());
                localStorage.setItem('studentData', JSON.stringify({
                    rollNumber: rollNumber,
                    name: 'Harshit Kumar Sharma',
                    course: 'BCA',
                    email: 'harshit@example.com',
                    mobile: '9876543210'
                }));
                
                showMessage('Login successful! Redirecting...', 'success');
                showToast('Welcome back! Login successful', 'success');
                
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            }, 1500);
        });
        
        function showMessage(message, type) {
            const messageDiv = document.getElementById('message');
            messageDiv.className = `mb-4 p-4 rounded-lg ${type === 'success' ? 'bg-green-100 border border-green-400 text-green-800' : 'bg-red-100 border border-red-400 text-red-800'}`;
            messageDiv.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'} mr-2"></i>${message}`;
            messageDiv.classList.remove('hidden');
        }
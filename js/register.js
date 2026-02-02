      document.getElementById('rollNumber').addEventListener('input', function(e) {
            this.value = this.value.replace(/[^0-9]/g, '');
            if (this.value.length > 11) {
                this.value = this.value.slice(0, 11);
            }
        });

        // Restrict mobile to numbers only
        document.getElementById('mobile').addEventListener('input', function(e) {
            this.value = this.value.replace(/[^0-9]/g, '');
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

        // Auto-capitalize name fields
        document.getElementById('fullName').addEventListener('input', function(e) {
            e.target.value = e.target.value.toUpperCase();
        });

        document.getElementById('fatherName').addEventListener('input', function(e) {
            e.target.value = e.target.value.toUpperCase();
        });

        // Registration Form Submission
        document.getElementById('registerForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const rollNumber = document.getElementById('rollNumber').value;
            const mobile = document.getElementById('mobile').value;
            
            // Validate passwords match
            if (password !== confirmPassword) {
                showMessage('Passwords do not match!', 'error');
                showToast('Passwords do not match!', 'error');
                return;
            }
            
            // Validate roll number (11 digits)
            if (!/^\d{11}$/.test(rollNumber)) {
                showMessage('Please enter a valid 11-digit roll number', 'error');
                showToast('Roll number must be 11 digits', 'error');
                return;
            }
            
            // Validate mobile number
            if (!/^\d{10}$/.test(mobile)) {
                showMessage('Please enter a valid 10-digit mobile number', 'error');
                showToast('Mobile number must be 10 digits', 'error');
                return;
            }
            
            const button = document.querySelector('button[type="submit"]');
            button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Registering...';
            button.disabled = true;
            
            // Simulate registration (Replace with actual API call)
            setTimeout(() => {
                const formData = new FormData(e.target);
                const userData = Object.fromEntries(formData.entries());
                
                // Store user data (In production, this would be sent to backend)
                localStorage.setItem('registeredUser_' + rollNumber, JSON.stringify(userData));
                
                showMessage('Registration successful! Redirecting to login...', 'success');
                showToast('Registration successful!', 'success');
                
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            }, 1500);
        });
        
        function showMessage(message, type) {
            const messageDiv = document.getElementById('message');
            messageDiv.className = `mb-4 p-4 rounded-lg ${type === 'success' ? 'bg-green-100 border border-green-400 text-green-800' : 'bg-red-100 border border-red-400 text-red-800'}`;
            messageDiv.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'} mr-2"></i>${message}`;
            messageDiv.classList.remove('hidden');
            
            // Scroll to message
            messageDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
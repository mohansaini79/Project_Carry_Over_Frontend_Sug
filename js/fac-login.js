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

        // Faculty Login Form Submission
        document.getElementById('facultyLoginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const facultyId = document.getElementById('facultyId').value;
            const password = document.getElementById('password').value;
            const role = document.querySelector('input[name="role"]:checked')?.value;
            
            if (!role) {
                showMessage('Please select your role', 'error');
                return;
            }
            
            const button = document.querySelector('button[type="submit"]');
            button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Logging in...';
            button.disabled = true;
            
            // Demo login validation
            const validCredentials = {
                'FAC001': { password: 'admin123', name: 'Dr. Rajesh Kumar', role: 'Faculty', department: 'CSE' },
                'FAC002': { password: 'admin123', name: 'Prof. Anita Sharma', role: 'Coordinator', department: 'CSE' },
                'HOD001': { password: 'admin123', name: 'Dr. Suresh Verma', role: 'HOD', department: 'CSE' }
            };
            
            setTimeout(() => {
                if (validCredentials[facultyId] && validCredentials[facultyId].password === password) {
                    // Store faculty data
                    localStorage.setItem('facultyToken', 'faculty_token_' + Date.now());
                    localStorage.setItem('facultyData', JSON.stringify({
                        facultyId: facultyId,
                        name: validCredentials[facultyId].name,
                        role: role,
                        department: validCredentials[facultyId].department
                    }));
                    
                    showMessage('Login successful! Redirecting...', 'success');
                    showToast('Welcome to Faculty Dashboard!', 'success');
                    
                    setTimeout(() => {
                        window.location.href = 'faculty-dashboard.html';
                    }, 1500);
                } else {
                    showMessage('Invalid Faculty ID or Password', 'error');
                    showToast('Login failed! Check credentials', 'error');
                    button.innerHTML = '<i class="fas fa-sign-in-alt mr-2"></i>Login to Faculty Dashboard';
                    button.disabled = false;
                }
            }, 1500);
        });
        
        function showMessage(message, type) {
            const messageDiv = document.getElementById('message');
            messageDiv.className = `mb-4 p-4 rounded-lg ${type === 'success' ? 'bg-green-100 border border-green-400 text-green-800' : 'bg-red-100 border border-red-400 text-red-800'}`;
            messageDiv.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'} mr-2"></i>${message}`;
            messageDiv.classList.remove('hidden');
        }
    
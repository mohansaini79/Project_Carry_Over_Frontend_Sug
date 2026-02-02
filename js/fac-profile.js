 if (!localStorage.getItem('facultyToken')) {
            window.location.href = 'faculty-login.html';
        }

        // Load faculty data
        const facultyData = JSON.parse(localStorage.getItem('facultyData') || '{}');
        document.getElementById('facultyNameDisplay').textContent = facultyData.name || 'Faculty';
        document.getElementById('facultyIdDisplay').textContent = facultyData.facultyId || 'N/A';
        document.getElementById('facultyRoleDisplay').textContent = facultyData.role || 'Faculty';
        document.getElementById('facultyDeptDisplay').textContent = facultyData.department + ' Department' || 'Department';
        document.getElementById('facultyEmailDisplay').textContent = facultyData.email || 'email@example.com';
        
        // Set initials
        if (facultyData.name) {
            const names = facultyData.name.split(' ');
            const initials = names.length >= 2 ? names[0][0] + names[names.length-1][0] : names[0][0];
            document.getElementById('facultyInitials').textContent = initials.toUpperCase();
        }

        // Toggle edit mode
        function toggleEdit(section) {
            const viewDiv = document.getElementById(section + 'View');
            const editDiv = document.getElementById(section + 'Edit');
            
            if (viewDiv.classList.contains('hidden')) {
                viewDiv.classList.remove('hidden');
                editDiv.classList.add('hidden');
            } else {
                viewDiv.classList.add('hidden');
                editDiv.classList.remove('hidden');
            }
        }

        function saveChanges(section) {
            showToast('Saving changes...', 'info');
            
            setTimeout(() => {
                showToast('Changes saved successfully!', 'success');
                toggleEdit(section);
            }, 1000);
        }

        // Password form
        document.getElementById('passwordForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const currentPassword = document.getElementById('currentPassword').value;
            const newPassword = document.getElementById('newPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (newPassword !== confirmPassword) {
                showToast('New passwords do not match!', 'error');
                return;
            }
            
            if (newPassword.length < 8) {
                showToast('Password must be at least 8 characters long', 'error');
                return;
            }
            
            showToast('Updating password...', 'info');
            
            setTimeout(() => {
                showToast('Password updated successfully!', 'success');
                this.reset();
            }, 1500);
        });

        // Logout
        document.getElementById('logoutBtn').addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                localStorage.removeItem('facultyToken');
                localStorage.removeItem('facultyData');
                showToast('Logged out successfully', 'success');
                setTimeout(() => {
                    window.location.href = 'faculty-login.html';
                }, 1500);
            }
        });

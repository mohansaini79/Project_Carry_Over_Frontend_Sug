 if (!localStorage.getItem('studentToken')) {
            window.location.href = 'login.html';
        }

        // Load student data
        const studentData = JSON.parse(localStorage.getItem('studentData') || '{}');
        document.getElementById('studentName').textContent = studentData.name || 'Student';
        document.getElementById('profileName').textContent = studentData.name || 'Student';
        document.getElementById('profileRoll').textContent = studentData.rollNumber || 'N/A';
        document.getElementById('profileCourse').textContent = studentData.course || 'N/A';
        document.getElementById('profileEmail').textContent = studentData.email || 'N/A';
        
        // Set initials
        if (studentData.name) {
            const names = studentData.name.split(' ');
            const initials = names.length >= 2 ? names[0][0] + names[names.length-1][0] : names[0][0];
            document.getElementById('studentInitials').textContent = initials.toUpperCase();
        }

        // Logout functionality
        document.getElementById('logoutBtn').addEventListener('click', function() {
            if (confirm('Are you sure you want to logout?')) {
                localStorage.removeItem('studentToken');
                localStorage.removeItem('studentData');
                showToast('Logged out successfully', 'success');
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1500);
            }
        });

        // Load applications (Demo data)
        loadApplications();

        function loadApplications() {
            const applications = JSON.parse(localStorage.getItem('applications') || '[]');
            const container = document.getElementById('applicationsContainer');
            
            if (applications.length > 0) {
                let html = '<div class="space-y-4">';
                applications.forEach((app, index) => {
                    const statusColors = {
                        'Pending': 'bg-yellow-100 text-yellow-800',
                        'Approved': 'bg-green-100 text-green-800',
                        'Rejected': 'bg-red-100 text-red-800',
                        'Under Review': 'bg-blue-100 text-blue-800'
                    };
                    
                    html += `
                        <div class="border-2 border-gray-200 rounded-lg p-4 hover:border-blue-300 transition">
                            <div class="flex items-center justify-between">
                                <div class="flex-1">
                                    <h4 class="font-bold text-gray-800">Application #${app.id || (index + 1)}</h4>
                                    <p class="text-sm text-gray-600 mt-1">Submitted: ${app.date || new Date().toLocaleDateString()}</p>
                                    <p class="text-sm text-gray-600">Subjects: ${app.subjects || 3} | Fee: ₹${app.totalFee || '0'}</p>
                                    ${app.rollNumber ? `<p class="text-sm text-gray-600">Roll No: ${app.rollNumber}</p>` : ''}
                                </div>
                                <div>
                                    <span class="px-4 py-2 rounded-full text-sm font-semibold ${statusColors[app.status] || statusColors['Pending']}">
                                        ${app.status || 'Pending'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    `;
                });
                html += '</div>';
                container.innerHTML = html;
            }
        }

        // Show welcome message
        setTimeout(() => {
            showToast(`Welcome back, ${studentData.name || 'Student'}!`, 'info', 3000);
        }, 500);
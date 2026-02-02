   // Check authentication
        if (!localStorage.getItem('studentToken')) {
            window.location.href = 'login.html';
        }

        // Load applications
        loadApplications();

        function loadApplications() {
            const applications = JSON.parse(localStorage.getItem('applications') || '[]');
            const container = document.getElementById('applicationsContainer');
            const emptyState = document.getElementById('emptyState');

            if (applications.length === 0) {
                container.classList.add('hidden');
                emptyState.classList.remove('hidden');
                return;
            }

            container.classList.remove('hidden');
            emptyState.classList.add('hidden');

            let html = '';
            applications.forEach((app, index) => {
                const statusConfig = {
                    'Pending': {
                        color: 'yellow',
                        icon: 'fa-clock',
                        bgClass: 'bg-yellow-100',
                        textClass: 'text-yellow-800',
                        borderClass: 'border-yellow-300'
                    },
                    'Under Review': {
                        color: 'blue',
                        icon: 'fa-search',
                        bgClass: 'bg-blue-100',
                        textClass: 'text-blue-800',
                        borderClass: 'border-blue-300'
                    },
                    'Approved': {
                        color: 'green',
                        icon: 'fa-check-circle',
                        bgClass: 'bg-green-100',
                        textClass: 'text-green-800',
                        borderClass: 'border-green-300'
                    },
                    'Rejected': {
                        color: 'red',
                        icon: 'fa-times-circle',
                        bgClass: 'bg-red-100',
                        textClass: 'text-red-800',
                        borderClass: 'border-red-300'
                    }
                };

                const config = statusConfig[app.status] || statusConfig['Pending'];

                html += `
                    <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
                        <div class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4">
                            <div class="flex items-center justify-between">
                                <div>
                                    <h3 class="text-xl font-bold">Application #${app.id}</h3>
                                    <p class="text-blue-100 text-sm">Submitted on ${app.date}</p>
                                </div>
                                <div class="${config.bgClass} ${config.textClass} px-4 py-2 rounded-full font-semibold flex items-center">
                                    <i class="fas ${config.icon} mr-2"></i>${app.status}
                                </div>
                            </div>
                        </div>

                        <div class="p-6">
                            <!-- Application Details -->
                            <div class="grid md:grid-cols-3 gap-6 mb-6">
                                <div class="flex items-start">
                                    <i class="fas fa-book text-blue-600 text-2xl mr-3 mt-1"></i>
                                    <div>
                                        <p class="text-sm text-gray-500">Subjects</p>
                                        <p class="font-bold text-gray-800">${app.subjects} Subjects</p>
                                    </div>
                                </div>
                                <div class="flex items-start">
                                    <i class="fas fa-rupee-sign text-green-600 text-2xl mr-3 mt-1"></i>
                                    <div>
                                        <p class="text-sm text-gray-500">Total Fee</p>
                                        <p class="font-bold text-gray-800">₹${app.totalFee}</p>
                                    </div>
                                </div>
                                <div class="flex items-start">
                                    <i class="fas fa-hashtag text-purple-600 text-2xl mr-3 mt-1"></i>
                                    <div>
                                        <p class="text-sm text-gray-500">Transaction ID</p>
                                        <p class="font-bold text-gray-800">${app.transactionId || 'N/A'}</p>
                                    </div>
                                </div>
                            </div>

                            <!-- Timeline -->
                            <div class="border-t border-gray-200 pt-6">
                                <h4 class="font-bold text-gray-800 mb-4 flex items-center">
                                    <i class="fas fa-history mr-2 text-blue-600"></i>Application Timeline
                                </h4>
                                <div class="ml-4">
                                    ${generateTimeline(app)}
                                </div>
                            </div>

                            <!-- Admin Remarks (if rejected) -->
                            ${app.status === 'Rejected' ? `
                                <div class="mt-6 bg-red-50 border-l-4 border-red-500 p-4 rounded">
                                    <h4 class="font-bold text-red-800 mb-2 flex items-center">
                                        <i class="fas fa-exclamation-circle mr-2"></i>Rejection Reason
                                    </h4>
                                    <p class="text-red-700 text-sm">${app.remarks || 'Payment verification failed. Please contact the department.'}</p>
                                </div>
                            ` : ''}

                            <!-- Actions -->
                            <div class="mt-6 flex space-x-3">
                                <button onclick="viewDetails('${app.id}')" class="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                                    <i class="fas fa-eye mr-2"></i>View Details
                                </button>
                                ${app.status === 'Approved' ? `
                                    <button onclick="downloadAdmitCard('${app.id}')" class="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition">
                                        <i class="fas fa-download mr-2"></i>Download Admit Card
                                    </button>
                                ` : ''}
                                ${app.status === 'Rejected' ? `
                                    <button onclick="reapply('${app.id}')" class="flex-1 bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition">
                                        <i class="fas fa-redo mr-2"></i>Reapply
                                    </button>
                                ` : ''}
                            </div>
                        </div>
                    </div>
                `;
            });

            container.innerHTML = html;
        }

        function generateTimeline(app) {
            const timelineSteps = [
                { status: 'Submitted', icon: 'fa-paper-plane', color: 'green', completed: true, date: app.date },
                { status: 'Payment Verification', icon: 'fa-credit-card', color: app.status !== 'Pending' ? 'green' : 'yellow', completed: app.status !== 'Pending', date: app.paymentDate },
                { status: 'Under Review', icon: 'fa-search', color: app.status === 'Under Review' || app.status === 'Approved' || app.status === 'Rejected' ? 'green' : 'gray', completed: app.status === 'Under Review' || app.status === 'Approved' || app.status === 'Rejected' },
                { status: app.status === 'Rejected' ? 'Rejected' : 'Approved', icon: app.status === 'Rejected' ? 'fa-times-circle' : 'fa-check-circle', color: app.status === 'Approved' ? 'green' : app.status === 'Rejected' ? 'red' : 'gray', completed: app.status === 'Approved' || app.status === 'Rejected' }
            ];

            let html = '';
            timelineSteps.forEach((step, index) => {
                const colorClasses = {
                    'green': 'border-green-500 bg-green-500',
                    'yellow': 'border-yellow-500 bg-yellow-500',
                    'red': 'border-red-500 bg-red-500',
                    'gray': 'border-gray-300 bg-white'
                };

                html += `
                    <div class="timeline-item">
                        <div class="timeline-dot ${colorClasses[step.color]}"></div>
                        <div class="timeline-line"></div>
                        <div>
                            <p class="font-semibold text-gray-800 flex items-center">
                                <i class="fas ${step.icon} mr-2 text-${step.color}-600"></i>${step.status}
                            </p>
                            <p class="text-sm text-gray-500 mt-1">${step.completed && step.date ? step.date : step.completed ? 'Completed' : 'Pending'}</p>
                        </div>
                    </div>
                `;
            });

            return html;
        }

        function viewDetails(appId) {
            showToast('Loading application details...', 'info');
            setTimeout(() => {
                showToast('Application details loaded successfully!', 'success');
            }, 1000);
        }

        function downloadAdmitCard(appId) {
            showToast('Downloading admit card...', 'info');
            setTimeout(() => {
                showToast('Admit card downloaded successfully!', 'success');
            }, 2000);
        }

        function reapply(appId) {
            if (confirm('Do you want to submit a new application?')) {
                showToast('Redirecting to application form...', 'info');
                setTimeout(() => {
                    window.location.href = 'application-form.html';
                }, 1500);
            }
        }

        // Demo: Add sample data if no applications exist
        if (JSON.parse(localStorage.getItem('applications') || '[]').length === 0) {
            const sampleApps = [
                {
                    id: 'APP1737564001',
                    date: '20/01/2026',
                    subjects: 4,
                    totalFee: '2600',
                    status: 'Approved',
                    transactionId: 'UPI264782991',
                    paymentDate: '20/01/2026'
                },
                {
                    id: 'APP1737564002',
                    date: '22/01/2026',
                    subjects: 3,
                    totalFee: '2400',
                    status: 'Pending',
                    transactionId: 'NEFT123456789',
                    paymentDate: '22/01/2026'
                }
            ];
            localStorage.setItem('applications', JSON.stringify(sampleApps));
            loadApplications();
            
            // Show welcome toast
            setTimeout(() => {
                showToast('Welcome! Here are your applications', 'success');
            }, 500);
        }
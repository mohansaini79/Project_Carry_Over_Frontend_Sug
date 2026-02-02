  if (!localStorage.getItem('facultyToken')) {
            window.location.href = 'faculty-login.html';
        }

        // Initialize Charts
        // Status Chart (Pie)
        const statusCtx = document.getElementById('statusChart').getContext('2d');
        const statusChart = new Chart(statusCtx, {
            type: 'pie',
            data: {
                labels: ['Approved', 'Pending', 'Rejected', 'Under Review'],
                datasets: [{
                    data: [14, 8, 2, 0],
                    backgroundColor: [
                        '#10b981',
                        '#f59e0b',
                        '#ef4444',
                        '#3b82f6'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });

        // Course Chart (Doughnut)
        const courseCtx = document.getElementById('courseChart').getContext('2d');
        const courseChart = new Chart(courseCtx, {
            type: 'doughnut',
            data: {
                labels: ['BCA', 'MCA', 'B.Tech', 'M.Tech'],
                datasets: [{
                    data: [15, 5, 3, 1],
                    backgroundColor: [
                        '#667eea',
                        '#764ba2',
                        '#f093fb',
                        '#4facfe'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });

        // Trend Chart (Line)
        const trendCtx = document.getElementById('trendChart').getContext('2d');
        const trendChart = new Chart(trendCtx, {
            type: 'line',
            data: {
                labels: ['18 Jan', '19 Jan', '20 Jan', '21 Jan', '22 Jan', '23 Jan'],
                datasets: [
                    {
                        label: 'Applications Received',
                        data: [3, 5, 4, 6, 3, 3],
                        borderColor: '#3b82f6',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        tension: 0.4
                    },
                    {
                        label: 'Applications Approved',
                        data: [2, 4, 3, 3, 2, 0],
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });

        // Functions
        function applyFilters() {
            const fromDate = document.getElementById('fromDate').value;
            const toDate = document.getElementById('toDate').value;
            const course = document.getElementById('courseFilter').value;
            
            showToast('Applying filters...', 'info');
            
            // In production, fetch filtered data from API
            setTimeout(() => {
                showToast('Filters applied successfully', 'success');
                // Update charts and tables with filtered data
            }, 1000);
        }

        function generatePDF() {
            showToast('Generating PDF report...', 'info');
            setTimeout(() => {
                showToast('PDF report generated successfully!', 'success');
                // Implement PDF generation
            }, 1500);
        }

        function generateExcel() {
            showToast('Generating Excel report...', 'info');
            setTimeout(() => {
                showToast('Excel report generated successfully!', 'success');
                // Implement Excel generation
            }, 1500);
        }

        function generateReport(type) {
            const reportNames = {
                'pending': 'Pending Applications',
                'approved': 'Approved Applications',
                'fees': 'Fee Collection',
                'subjects': 'Subject-wise Analysis'
            };
            
            showToast(`Generating ${reportNames[type]} report...`, 'info');
            setTimeout(() => {
                showToast(`${reportNames[type]} report ready for download!`, 'success');
                // Implement specific report generation
            }, 1500);
        }

        // Set default date range (last 30 days)
        const today = new Date();
        const thirtyDaysAgo = new Date(today);
        thirtyDaysAgo.setDate(today.getDate() - 30);
        
        document.getElementById('toDate').valueAsDate = today;
        document.getElementById('fromDate').valueAsDate = thirtyDaysAgo;

  // Load pending application data
        const pendingApp = JSON.parse(localStorage.getItem('pendingApplication') || '{}');
        
        if (pendingApp.id) {
            document.getElementById('applicationId').textContent = pendingApp.id;
            document.getElementById('submissionDate').textContent = pendingApp.date;
            document.getElementById('totalAmount').textContent = '₹' + pendingApp.totalFee;
        } else {
            // No pending application, redirect to dashboard
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 100);
        }
 if (!localStorage.getItem('facultyToken')) {
            window.location.href = 'faculty-login.html';
        }

        // Get application ID from URL
        const urlParams = new URLSearchParams(window.location.search);
        const appId = urlParams.get('id');

        // Modal functions
        function showApproveModal() {
            document.getElementById('approveModal').classList.remove('hidden');
        }

        function showRejectModal() {
            document.getElementById('rejectModal').classList.remove('hidden');
        }

        function showHoldModal() {
            document.getElementById('holdModal').classList.remove('hidden');
        }

        function closeModal(modalId) {
            document.getElementById(modalId).classList.add('hidden');
        }

        function confirmApprove() {
            const comments = document.getElementById('approveComments').value;
            const examDate = document.getElementById('examDate').value;
            
            if (!examDate) {
                showToast('Please select examination date', 'error');
                return;
            }

            // In production, make API call here
            showToast('Application approved successfully!', 'success');
            
            // Update UI
            document.getElementById('statusBadge').className = 'px-4 py-2 rounded-full text-sm font-semibold bg-green-100 text-green-800';
            document.getElementById('statusBadge').textContent = 'Approved';
            document.getElementById('actionButtons').innerHTML = '<p class="text-green-600 font-semibold"><i class="fas fa-check-circle mr-2"></i>This application has been approved</p>';
            
            closeModal('approveModal');
            
            // Send notification email
            setTimeout(() => {
                showToast('Approval notification sent to student', 'info');
            }, 1500);
        }

        function confirmReject() {
            const reason = document.getElementById('rejectReason').value.trim();
            
            if (!reason) {
                showToast('Please provide a reason for rejection', 'error');
                return;
            }

            // In production, make API call here
            showToast('Application rejected', 'error');
            
            // Update UI
            document.getElementById('statusBadge').className = 'px-4 py-2 rounded-full text-sm font-semibold bg-red-100 text-red-800';
            document.getElementById('statusBadge').textContent = 'Rejected';
            document.getElementById('actionButtons').innerHTML = '<p class="text-red-600 font-semibold"><i class="fas fa-times-circle mr-2"></i>This application has been rejected</p>';
            
            closeModal('rejectModal');
            
            // Send notification email
            setTimeout(() => {
                showToast('Rejection notification sent to student', 'info');
            }, 1500);
        }

        function confirmHold() {
            const reason = document.getElementById('holdReason').value.trim();
            
            if (!reason) {
                showToast('Please specify the hold reason', 'error');
                return;
            }

            // In production, make API call here
            showToast('Application put on hold', 'warning');
            
            // Update UI
            document.getElementById('statusBadge').className = 'px-4 py-2 rounded-full text-sm font-semibold bg-orange-100 text-orange-800';
            document.getElementById('statusBadge').textContent = 'On Hold';
            
            closeModal('holdModal');
            
            // Send notification email
            setTimeout(() => {
                showToast('Clarification request sent to student', 'info');
            }, 1500);
        }

        // Comments functionality
        function addComment() {
            const commentInput = document.getElementById('commentInput');
            const comment = commentInput.value.trim();
            
            if (!comment) {
                showToast('Please enter a comment', 'error');
                return;
            }

            const facultyData = JSON.parse(localStorage.getItem('facultyData') || '{}');
            const commentsSection = document.getElementById('commentsSection');
            
            // Remove "no comments" message if exists
            const noComments = commentsSection.querySelector('.italic');
            if (noComments) noComments.remove();
            
            // Add new comment
            const commentDiv = document.createElement('div');
            commentDiv.className = 'bg-blue-50 border-l-4 border-blue-500 p-3 rounded';
            commentDiv.innerHTML = `
                <p class="text-sm font-semibold text-blue-800">${facultyData.name || 'Faculty'}</p>
                <p class="text-sm text-blue-700 mt-1">${comment}</p>
                <p class="text-xs text-blue-600 mt-1">${new Date().toLocaleString('en-IN')}</p>
            `;
            
            commentsSection.insertBefore(commentDiv, commentsSection.firstChild);
            commentInput.value = '';
            
            showToast('Comment added successfully', 'success');
        }

        // Quick actions
        function downloadApplication() {
            showToast('Downloading application...', 'info');
            window.print();
        }

        function sendEmail() {
            showToast('Sending email to student...', 'info');
            setTimeout(() => {
                showToast('Email sent successfully!', 'success');
            }, 1500);
        }

        function generateAdmitCard() {
            const status = document.getElementById('statusBadge').textContent.trim();
            if (status !== 'Approved') {
                showToast('Application must be approved first', 'error');
                return;
            }
            showToast('Generating admit card...', 'info');
            setTimeout(() => {
                showToast('Admit card generated successfully!', 'success');
            }, 1500);
        }

        // Close modals on Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal('approveModal');
                closeModal('rejectModal');
                closeModal('holdModal');
            }
        });

        // Close modals when clicking outside
        ['approveModal', 'rejectModal', 'holdModal'].forEach(modalId => {
            document.getElementById(modalId).addEventListener('click', function(e) {
                if (e.target === this) {
                    closeModal(modalId);
                }
            });
        });
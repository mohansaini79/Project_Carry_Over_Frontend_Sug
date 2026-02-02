 const pendingApp = JSON.parse(localStorage.getItem('pendingApplication') || '{}');
        
        if (pendingApp.id) {
            document.getElementById('appId').textContent = pendingApp.id;
            document.getElementById('amountPaid').textContent = '₹' + pendingApp.totalFee;
        }

        // Set max date to today
        document.getElementById('paymentDate').value = new Date().toISOString().split('T')[0];

        // File upload handling
        const dropArea = document.getElementById('dropArea');
        const fileInput = document.getElementById('paymentFile');
        const filePreview = document.getElementById('filePreview');

        // Prevent default drag behaviors
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            dropArea.addEventListener(eventName, preventDefaults, false);
        });

        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }

        // Highlight drop area when item is dragged over
        ['dragenter', 'dragover'].forEach(eventName => {
            dropArea.addEventListener(eventName, () => {
                dropArea.classList.add('drag-over');
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropArea.addEventListener(eventName, () => {
                dropArea.classList.remove('drag-over');
            }, false);
        });

        // Handle dropped files
        dropArea.addEventListener('drop', (e) => {
            const files = e.dataTransfer.files;
            handleFiles(files);
        }, false);

        // Handle file selection
        fileInput.addEventListener('change', function() {
            handleFiles(this.files);
        });

        function handleFiles(files) {
            if (files.length === 0) return;

            const file = files[0];
            
            // Validate file type
            const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
            if (!validTypes.includes(file.type)) {
                showMessage('Please upload only JPG, JPEG, PNG, or PDF files', 'error');
                return;
            }

            // Validate file size (2MB)
            if (file.size > 2 * 1024 * 1024) {
                showMessage('File size should not exceed 2MB', 'error');
                return;
            }

            // Show preview
            document.getElementById('fileName').textContent = file.name;
            document.getElementById('fileSize').textContent = formatFileSize(file.size);
            filePreview.classList.remove('hidden');
        }

        function removeFile() {
            fileInput.value = '';
            filePreview.classList.add('hidden');
        }

        function formatFileSize(bytes) {
            if (bytes === 0) return '0 Bytes';
            const k = 1024;
            const sizes = ['Bytes', 'KB', 'MB'];
            const i = Math.floor(Math.log(bytes) / Math.log(k));
            return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
        }

        // Auto-capitalize transaction ID
        document.getElementById('transactionId').addEventListener('input', function(e) {
            e.target.value = e.target.value.toUpperCase();
        });

        // Form submission
        document.getElementById('paymentProofForm').addEventListener('submit', function(e) {
            e.preventDefault();

            if (!document.getElementById('confirmPayment').checked) {
                showMessage('Please confirm the payment declaration', 'error');
                return;
            }

            if (!fileInput.files.length) {
                showMessage('Please upload payment proof', 'error');
                return;
            }

            const button = document.querySelector('button[type="submit"]');
            button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Submitting...';
            button.disabled = true;

            // Simulate submission
            setTimeout(() => {
                // Save payment data
                pendingApp.paymentSubmitted = true;
                pendingApp.transactionId = document.getElementById('transactionId').value;
                pendingApp.paymentMethod = document.getElementById('paymentMethod').value;
                pendingApp.paymentDate = document.getElementById('paymentDate').value;
                
                // Save to applications
                const applications = JSON.parse(localStorage.getItem('applications') || '[]');
                applications.unshift(pendingApp);
                localStorage.setItem('applications', JSON.stringify(applications));
                localStorage.removeItem('pendingApplication');

                showMessage('Payment proof submitted successfully!', 'success');

                setTimeout(() => {
                    window.location.href = 'application-status.html';
                }, 2000);
            }, 2000);
        });

        function showMessage(message, type) {
            const messageDiv = document.getElementById('message');
            messageDiv.className = `mb-6 p-4 rounded-lg ${type === 'success' ? 'bg-green-100 border border-green-400 text-green-800' : 'bg-red-100 border border-red-400 text-red-800'}`;
            messageDiv.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'} mr-2"></i>${message}`;
            messageDiv.classList.remove('hidden');
            messageDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
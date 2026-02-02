  if (!localStorage.getItem('facultyToken')) {
            window.location.href = 'faculty-login.html';
        }

        // Demo data
        let allApplications = [
            {
                id: 'APP1737650001',
                studentName: 'HARSHIT KUMAR SHARMA',
                rollNumber: '33019900604',
                enrollmentNo: 'EN2022001',
                course: 'BCA',
                subjects: 3,
                fee: 1800,
                date: '2026-01-23',
                status: 'Pending'
            },
            {
                id: 'APP1737650002',
                studentName: 'RAHUL KUMAR',
                rollNumber: '33019900605',
                enrollmentNo: 'EN2022002',
                course: 'BCA',
                subjects: 2,
                fee: 1300,
                date: '2026-01-23',
                status: 'Approved'
            },
            {
                id: 'APP1737650003',
                studentName: 'PRIYA SHARMA',
                rollNumber: '33019900606',
                enrollmentNo: 'EN2022003',
                course: 'BCA',
                subjects: 4,
                fee: 2300,
                date: '2026-01-22',
                status: 'Pending'
            },
            {
                id: 'APP1737650004',
                studentName: 'AMIT VERMA',
                rollNumber: '33019900607',
                enrollmentNo: 'EN2021045',
                course: 'MCA',
                subjects: 2,
                fee: 1300,
                date: '2026-01-22',
                status: 'Approved'
            },
            {
                id: 'APP1737650005',
                studentName: 'NEHA GUPTA',
                rollNumber: '33019900608',
                enrollmentNo: 'EN2022004',
                course: 'BCA',
                subjects: 3,
                fee: 1800,
                date: '2026-01-21',
                status: 'Rejected'
            },
            {
                id: 'APP1737650006',
                studentName: 'VIKRAM SINGH',
                rollNumber: '33019900609',
                enrollmentNo: 'EN2022005',
                course: 'B.Tech',
                subjects: 5,
                fee: 2800,
                date: '2026-01-21',
                status: 'Pending'
            },
            {
                id: 'APP1737650007',
                studentName: 'ANJALI PATEL',
                rollNumber: '33019900610',
                enrollmentNo: 'EN2021046',
                course: 'MCA',
                subjects: 3,
                fee: 1800,
                date: '2026-01-20',
                status: 'Under Review'
            },
            {
                id: 'APP1737650008',
                studentName: 'DEEPAK YADAV',
                rollNumber: '33019900611',
                enrollmentNo: 'EN2022006',
                course: 'BCA',
                subjects: 2,
                fee: 1300,
                date: '2026-01-20',
                status: 'Approved'
            }
        ];

        let filteredApplications = [...allApplications];
        let currentPage = 1;
        const itemsPerPage = 10;

        // Load applications
        loadApplications();

        function loadApplications() {
            const tableBody = document.getElementById('applicationsTableBody');
            
            if (filteredApplications.length === 0) {
                tableBody.innerHTML = `
                    <tr>
                        <td colspan="11" class="px-4 py-8 text-center text-gray-500">
                            <i class="fas fa-inbox text-4xl mb-2"></i>
                            <p>No applications found</p>
                        </td>
                    </tr>
                `;
                document.getElementById('showingCount').textContent = '0';
                document.getElementById('totalCount').textContent = '0';
                return;
            }

            const statusColors = {
                'Pending': 'bg-yellow-100 text-yellow-800',
                'Approved': 'bg-green-100 text-green-800',
                'Rejected': 'bg-red-100 text-red-800',
                'Under Review': 'bg-blue-100 text-blue-800'
            };

            // Pagination
            const startIndex = (currentPage - 1) * itemsPerPage;
            const endIndex = startIndex + itemsPerPage;
            const paginatedData = filteredApplications.slice(startIndex, endIndex);

            let html = '';
            paginatedData.forEach(app => {
                const formattedDate = new Date(app.date).toLocaleDateString('en-IN');
                html += `
                    <tr class="border-b border-gray-200 hover:bg-gray-50">
                        <td class="px-4 py-3">
                            <input type="checkbox" class="row-checkbox w-4 h-4 text-blue-600" value="${app.id}">
                        </td>
                        <td class="px-4 py-3 text-sm font-semibold text-gray-800">${app.id}</td>
                        <td class="px-4 py-3 text-sm text-gray-700">${app.studentName}</td>
                        <td class="px-4 py-3 text-sm text-gray-700">${app.rollNumber}</td>
                        <td class="px-4 py-3 text-sm text-gray-700">${app.enrollmentNo}</td>
                        <td class="px-4 py-3 text-sm text-gray-700">${app.course}</td>
                        <td class="px-4 py-3 text-sm text-gray-700 text-center">${app.subjects}</td>
                        <td class="px-4 py-3 text-sm font-semibold text-gray-700">₹${app.fee}</td>
                        <td class="px-4 py-3 text-sm text-gray-700">${formattedDate}</td>
                        <td class="px-4 py-3">
                            <span class="px-3 py-1 rounded-full text-xs font-semibold ${statusColors[app.status]}">
                                ${app.status}
                            </span>
                        </td>
                        <td class="px-4 py-3">
                            <a href="faculty-application-detail.html?id=${app.id}" class="text-blue-600 hover:text-blue-800 font-semibold text-sm">
                                View <i class="fas fa-arrow-right ml-1"></i>
                            </a>
                        </td>
                    </tr>
                `;
            });

            tableBody.innerHTML = html;

            // Update counts
            document.getElementById('showingCount').textContent = filteredApplications.length;
            document.getElementById('totalCount').textContent = allApplications.length;

            // Setup checkboxes
            setupCheckboxes();

            // Update pagination
            updatePagination();
        }

        // Search functionality
        document.getElementById('searchInput').addEventListener('input', function(e) {
            applyFilters();
        });

        // Filter functionality
        document.getElementById('statusFilter').addEventListener('change', applyFilters);
        document.getElementById('courseFilter').addEventListener('change', applyFilters);

        function applyFilters() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const statusFilter = document.getElementById('statusFilter').value;
            const courseFilter = document.getElementById('courseFilter').value;

            filteredApplications = allApplications.filter(app => {
                const matchesSearch = app.studentName.toLowerCase().includes(searchTerm) ||
                                    app.rollNumber.toLowerCase().includes(searchTerm) ||
                                    app.id.toLowerCase().includes(searchTerm) ||
                                    app.enrollmentNo.toLowerCase().includes(searchTerm);
                
                const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
                const matchesCourse = courseFilter === 'all' || app.course === courseFilter;

                return matchesSearch && matchesStatus && matchesCourse;
            });

            currentPage = 1;
            loadApplications();
        }

        function clearFilters() {
            document.getElementById('searchInput').value = '';
            document.getElementById('statusFilter').value = 'all';
            document.getElementById('courseFilter').value = 'all';
            applyFilters();
        }

        // Checkbox functionality
        function setupCheckboxes() {
            document.getElementById('selectAll').addEventListener('change', function() {
                const checkboxes = document.querySelectorAll('.row-checkbox');
                checkboxes.forEach(cb => cb.checked = this.checked);
                updateBulkActionsBar();
            });

            document.querySelectorAll('.row-checkbox').forEach(cb => {
                cb.addEventListener('change', updateBulkActionsBar);
            });
        }

        function updateBulkActionsBar() {
            const checkedBoxes = document.querySelectorAll('.row-checkbox:checked');
            const bulkBar = document.getElementById('bulkActionsBar');
            
            if (checkedBoxes.length > 0) {
                bulkBar.classList.remove('hidden');
                document.getElementById('selectedCount').textContent = checkedBoxes.length;
            } else {
                bulkBar.classList.add('hidden');
            }
        }

        function clearSelection() {
            document.querySelectorAll('.row-checkbox').forEach(cb => cb.checked = false);
            document.getElementById('selectAll').checked = false;
            updateBulkActionsBar();
        }

        // Bulk actions
        function bulkApprove() {
            if (confirm('Are you sure you want to approve selected applications?')) {
                const selected = Array.from(document.querySelectorAll('.row-checkbox:checked')).map(cb => cb.value);
                showToast(`${selected.length} applications approved successfully!`, 'success');
                clearSelection();
                // Update status in real implementation
            }
        }

        function bulkReject() {
            if (confirm('Are you sure you want to reject selected applications?')) {
                const selected = Array.from(document.querySelectorAll('.row-checkbox:checked')).map(cb => cb.value);
                showToast(`${selected.length} applications rejected!`, 'error');
                clearSelection();
                // Update status in real implementation
            }
        }

        // Export to Excel
        function exportToExcel() {
            showToast('Exporting to Excel...', 'info');
            // Implement Excel export logic
            setTimeout(() => {
                showToast('Data exported successfully!', 'success');
            }, 1500);
        }

        // Print table
        function printTable() {
            window.print();
        }

        // Sort table
        let sortDirection = {};
        function sortTable(column) {
            sortDirection[column] = !sortDirection[column];
            
            filteredApplications.sort((a, b) => {
                let aVal = a[column];
                let bVal = b[column];
                
                if (column === 'date') {
                    aVal = new Date(aVal);
                    bVal = new Date(bVal);
                }
                
                if (sortDirection[column]) {
                    return aVal > bVal ? 1 : -1;
                } else {
                    return aVal < bVal ? 1 : -1;
                }
            });
            
            loadApplications();
        }

        // Pagination
        function updatePagination() {
            const totalPages = Math.ceil(filteredApplications.length / itemsPerPage);
            document.getElementById('currentPage').textContent = currentPage;
            document.getElementById('totalPages').textContent = totalPages;

            const paginationButtons = document.getElementById('paginationButtons');
            let html = '';

            // Previous button
            html += `
                <button onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''} 
                    class="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed">
                    <i class="fas fa-chevron-left"></i>
                </button>
            `;

            // Page numbers
            for (let i = 1; i <= totalPages; i++) {
                if (i === currentPage) {
                    html += `
                        <button class="px-3 py-1 bg-blue-600 text-white rounded">${i}</button>
                    `;
                } else if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
                    html += `
                        <button onclick="changePage(${i})" class="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300">${i}</button>
                    `;
                } else if (i === currentPage - 2 || i === currentPage + 2) {
                    html += `<span class="px-2">...</span>`;
                }
            }

            // Next button
            html += `
                <button onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''} 
                    class="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed">
                    <i class="fas fa-chevron-right"></i>
                </button>
            `;

            paginationButtons.innerHTML = html;
        }

        function changePage(page) {
            const totalPages = Math.ceil(filteredApplications.length / itemsPerPage);
            if (page >= 1 && page <= totalPages) {
                currentPage = page;
                loadApplications();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }

        // Check URL parameters for filters
        const urlParams = new URLSearchParams(window.location.search);
        const statusParam = urlParams.get('status');
        if (statusParam) {
            document.getElementById('statusFilter').value = statusParam;
            applyFilters();
        }
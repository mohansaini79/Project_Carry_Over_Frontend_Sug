/**
 * Faculty Application Management
 * Handles application CRUD operations and status management
 */

// Get all applications
function getAllApplications() {
    const applications = localStorage.getItem('allApplications');
    return applications ? JSON.parse(applications) : getDemoApplications();
}

// Get demo applications data
function getDemoApplications() {
    return [
        {
            id: 'APP1737650001',
            studentName: 'HARSHIT KUMAR SHARMA',
            fatherName: 'DINESH KUMAR SHARMA',
            rollNumber: '33019900604',
            enrollmentNo: 'EN2022001',
            dob: '15/03/2004',
            gender: 'Male',
            category: 'General',
            course: 'BCA',
            branch: 'Computer Science',
            session: '2024-25',
            year: '2024',
            semester: '3RD',
            studentStatus: 'Regular',
            admissionYear: 2022,
            theorySubjects: [
                { name: 'DATA STRUCTURES', code: 'BCA301', fee: 500 },
                { name: 'DATABASE MANAGEMENT SYSTEM', code: 'BCA302', fee: 500 }
            ],
            practicalSubjects: [
                { name: 'DATA STRUCTURES LAB', code: 'BCA303', fee: 300 }
            ],
            totalSubjects: 3,
            totalFee: 1300,
            studentMobile: '9876543210',
            studentEmail: 'harshit@example.com',
            fatherMobile: '9876543211',
            submissionDate: '2026-01-23',
            submissionTime: '10:30:00',
            status: 'Pending',
            paymentStatus: 'Verified',
            transactionId: 'TXN123456789',
            comments: []
        },
        {
            id: 'APP1737650002',
            studentName: 'RAHUL KUMAR',
            fatherName: 'RAMESH KUMAR',
            rollNumber: '33019900605',
            enrollmentNo: 'EN2022002',
            dob: '20/05/2004',
            gender: 'Male',
            category: 'OBC',
            course: 'BCA',
            branch: 'Computer Science',
            session: '2024-25',
            year: '2024',
            semester: '3RD',
            studentStatus: 'Regular',
            admissionYear: 2022,
            theorySubjects: [
                { name: 'DATA STRUCTURES', code: 'BCA301', fee: 500 }
            ],
            practicalSubjects: [
                { name: 'DATA STRUCTURES LAB', code: 'BCA303', fee: 300 }
            ],
            totalSubjects: 2,
            totalFee: 800,
            studentMobile: '9876543220',
            studentEmail: 'rahul@example.com',
            fatherMobile: '9876543221',
            submissionDate: '2026-01-23',
            submissionTime: '11:15:00',
            status: 'Approved',
            paymentStatus: 'Verified',
            transactionId: 'TXN123456790',
            approvedBy: 'Dr. Rajesh Kumar',
            approvedDate: '2026-01-23',
            examDate: '2026-02-15',
            comments: [
                {
                    facultyName: 'Dr. Rajesh Kumar',
                    comment: 'All documents verified. Approved.',
                    timestamp: '2026-01-23T11:30:00'
                }
            ]
        },
        {
            id: 'APP1737650003',
            studentName: 'PRIYA SHARMA',
            fatherName: 'RAJESH SHARMA',
            rollNumber: '33019900606',
            enrollmentNo: 'EN2022003',
            dob: '10/08/2004',
            gender: 'Female',
            category: 'General',
            course: 'BCA',
            branch: 'Computer Science',
            session: '2024-25',
            year: '2024',
            semester: '3RD',
            studentStatus: 'Regular',
            admissionYear: 2022,
            theorySubjects: [
                { name: 'DATA STRUCTURES', code: 'BCA301', fee: 500 },
                { name: 'DATABASE MANAGEMENT SYSTEM', code: 'BCA302', fee: 500 },
                { name: 'WEB DEVELOPMENT', code: 'BCA303', fee: 500 }
            ],
            practicalSubjects: [
                { name: 'DATABASE LAB', code: 'BCA304', fee: 300 }
            ],
            totalSubjects: 4,
            totalFee: 1800,
            studentMobile: '9876543230',
            studentEmail: 'priya@example.com',
            fatherMobile: '9876543231',
            submissionDate: '2026-01-22',
            submissionTime: '14:20:00',
            status: 'Pending',
            paymentStatus: 'Verified',
            transactionId: 'TXN123456791',
            comments: []
        },
        {
            id: 'APP1737650004',
            studentName: 'AMIT VERMA',
            fatherName: 'SURESH VERMA',
            rollNumber: '33019900607',
            enrollmentNo: 'EN2021045',
            dob: '12/12/2003',
            gender: 'Male',
            category: 'SC',
            course: 'MCA',
            branch: 'Computer Applications',
            session: '2024-25',
            year: '2024',
            semester: '2ND',
            studentStatus: 'Readmitted',
            admissionYear: 2021,
            theorySubjects: [
                { name: 'ADVANCED JAVA', code: 'MCA201', fee: 500 }
            ],
            practicalSubjects: [
                { name: 'ADVANCED JAVA LAB', code: 'MCA202', fee: 300 }
            ],
            totalSubjects: 2,
            totalFee: 800,
            studentMobile: '9876543240',
            studentEmail: 'amit@example.com',
            fatherMobile: '9876543241',
            submissionDate: '2026-01-22',
            submissionTime: '16:45:00',
            status: 'Approved',
            paymentStatus: 'Verified',
            transactionId: 'TXN123456792',
            approvedBy: 'Prof. Anita Sharma',
            approvedDate: '2026-01-22',
            examDate: '2026-02-15',
            comments: []
        },
        {
            id: 'APP1737650005',
            studentName: 'NEHA GUPTA',
            fatherName: 'MANOJ GUPTA',
            rollNumber: '33019900608',
            enrollmentNo: 'EN2022004',
            dob: '25/06/2004',
            gender: 'Female',
            category: 'General',
            course: 'BCA',
            branch: 'Computer Science',
            session: '2024-25',
            year: '2024',
            semester: '3RD',
            studentStatus: 'Regular',
            admissionYear: 2022,
            theorySubjects: [
                { name: 'DATA STRUCTURES', code: 'BCA301', fee: 500 }
            ],
            practicalSubjects: [],
            totalSubjects: 1,
            totalFee: 500,
            studentMobile: '9876543250',
            studentEmail: 'neha@example.com',
            fatherMobile: '9876543251',
            submissionDate: '2026-01-21',
            submissionTime: '09:30:00',
            status: 'Rejected',
            paymentStatus: 'Verified',
            transactionId: 'TXN123456793',
            rejectedBy: 'Dr. Rajesh Kumar',
            rejectedDate: '2026-01-21',
            rejectionReason: 'Incomplete documentation. Fee receipt not clear.',
            comments: [
                {
                    facultyName: 'Dr. Rajesh Kumar',
                    comment: 'Fee receipt is not clear. Please resubmit with proper documents.',
                    timestamp: '2026-01-21T10:00:00'
                }
            ]
        }
    ];
}

// Save applications to localStorage
function saveApplications(applications) {
    localStorage.setItem('allApplications', JSON.stringify(applications));
}

// Get single application by ID
function getApplicationById(applicationId) {
    const applications = getAllApplications();
    return applications.find(app => app.id === applicationId);
}

// Update application status
function updateApplicationStatus(applicationId, status, data = {}) {
    return new Promise((resolve, reject) => {
        const applications = getAllApplications();
        const appIndex = applications.findIndex(app => app.id === applicationId);
        
        if (appIndex === -1) {
            reject({ success: false, message: 'Application not found' });
            return;
        }
        
        const faculty = getCurrentFaculty();
        if (!faculty) {
            reject({ success: false, message: 'Not authenticated' });
            return;
        }
        
        // Simulate API call
        setTimeout(() => {
            // Update application
            applications[appIndex].status = status;
            applications[appIndex].lastModified = new Date().toISOString();
            applications[appIndex].lastModifiedBy = faculty.name;
            
            // Status-specific updates
            switch(status) {
                case 'Approved':
                    applications[appIndex].approvedBy = faculty.name;
                    applications[appIndex].approvedDate = new Date().toISOString().split('T')[0];
                    applications[appIndex].examDate = data.examDate;
                    if (data.comments) {
                        applications[appIndex].comments.push({
                            facultyName: faculty.name,
                            comment: data.comments,
                            timestamp: new Date().toISOString()
                        });
                    }
                    logFacultyActivity('approve', `Approved application ${applicationId}`);
                    break;
                    
                case 'Rejected':
                    applications[appIndex].rejectedBy = faculty.name;
                    applications[appIndex].rejectedDate = new Date().toISOString().split('T')[0];
                    applications[appIndex].rejectionReason = data.reason;
                    if (data.reason) {
                        applications[appIndex].comments.push({
                            facultyName: faculty.name,
                            comment: data.reason,
                            timestamp: new Date().toISOString()
                        });
                    }
                    logFacultyActivity('reject', `Rejected application ${applicationId}`);
                    break;
                    
                case 'On Hold':
                    applications[appIndex].onHoldBy = faculty.name;
                    applications[appIndex].onHoldDate = new Date().toISOString().split('T')[0];
                    applications[appIndex].holdReason = data.reason;
                    if (data.reason) {
                        applications[appIndex].comments.push({
                            facultyName: faculty.name,
                            comment: 'On Hold: ' + data.reason,
                            timestamp: new Date().toISOString()
                        });
                    }
                    logFacultyActivity('hold', `Put application ${applicationId} on hold`);
                    break;
                    
                case 'Under Review':
                    applications[appIndex].reviewedBy = faculty.name;
                    applications[appIndex].reviewDate = new Date().toISOString().split('T')[0];
                    logFacultyActivity('review', `Started reviewing application ${applicationId}`);
                    break;
            }
            
            saveApplications(applications);
            
            resolve({ 
                success: true, 
                message: `Application ${status.toLowerCase()} successfully`,
                application: applications[appIndex]
            });
        }, 1000);
    });
}

// Add comment to application
function addApplicationComment(applicationId, comment) {
    return new Promise((resolve, reject) => {
        const applications = getAllApplications();
        const appIndex = applications.findIndex(app => app.id === applicationId);
        
        if (appIndex === -1) {
            reject({ success: false, message: 'Application not found' });
            return;
        }
        
        const faculty = getCurrentFaculty();
        if (!faculty) {
            reject({ success: false, message: 'Not authenticated' });
            return;
        }
        
        setTimeout(() => {
            applications[appIndex].comments.push({
                facultyName: faculty.name,
                comment: comment,
                timestamp: new Date().toISOString()
            });
            
            saveApplications(applications);
            logFacultyActivity('comment', `Added comment to application ${applicationId}`);
            
            resolve({ success: true, message: 'Comment added successfully' });
        }, 500);
    });
}

// Bulk approve applications
function bulkApproveApplications(applicationIds, examDate) {
    return new Promise((resolve, reject) => {
        const faculty = getCurrentFaculty();
        const permissions = getFacultyPermissions();
        
        if (!permissions.canBulkApprove) {
            reject({ success: false, message: 'You do not have permission for bulk approval' });
            return;
        }
        
        setTimeout(() => {
            const applications = getAllApplications();
            let approvedCount = 0;
            
            applicationIds.forEach(appId => {
                const appIndex = applications.findIndex(app => app.id === appId);
                if (appIndex !== -1 && applications[appIndex].status === 'Pending') {
                    applications[appIndex].status = 'Approved';
                    applications[appIndex].approvedBy = faculty.name;
                    applications[appIndex].approvedDate = new Date().toISOString().split('T')[0];
                    applications[appIndex].examDate = examDate;
                    approvedCount++;
                }
            });
            
            saveApplications(applications);
            logFacultyActivity('bulk_approve', `Bulk approved ${approvedCount} applications`);
            
            resolve({ 
                success: true, 
                message: `${approvedCount} applications approved successfully`,
                approvedCount: approvedCount
            });
        }, 1500);
    });
}

// Bulk reject applications
function bulkRejectApplications(applicationIds, reason) {
    return new Promise((resolve, reject) => {
        const faculty = getCurrentFaculty();
        const permissions = getFacultyPermissions();
        
        if (!permissions.canBulkApprove) {
            reject({ success: false, message: 'You do not have permission for bulk rejection' });
            return;
        }
        
        setTimeout(() => {
            const applications = getAllApplications();
            let rejectedCount = 0;
            
            applicationIds.forEach(appId => {
                const appIndex = applications.findIndex(app => app.id === appId);
                if (appIndex !== -1 && applications[appIndex].status === 'Pending') {
                    applications[appIndex].status = 'Rejected';
                    applications[appIndex].rejectedBy = faculty.name;
                    applications[appIndex].rejectedDate = new Date().toISOString().split('T')[0];
                    applications[appIndex].rejectionReason = reason;
                    rejectedCount++;
                }
            });
            
            saveApplications(applications);
            logFacultyActivity('bulk_reject', `Bulk rejected ${rejectedCount} applications`);
            
            resolve({ 
                success: true, 
                message: `${rejectedCount} applications rejected`,
                rejectedCount: rejectedCount
            });
        }, 1500);
    });
}

// Get application statistics
function getApplicationStatistics(filters = {}) {
    const applications = getAllApplications();
    
    // Apply filters
    let filteredApps = applications;
    
    if (filters.course) {
        filteredApps = filteredApps.filter(app => app.course === filters.course);
    }
    
    if (filters.fromDate) {
        filteredApps = filteredApps.filter(app => new Date(app.submissionDate) >= new Date(filters.fromDate));
    }
    
    if (filters.toDate) {
        filteredApps = filteredApps.filter(app => new Date(app.submissionDate) <= new Date(filters.toDate));
    }
    
    // Calculate statistics
    const stats = {
        total: filteredApps.length,
        pending: filteredApps.filter(app => app.status === 'Pending').length,
        approved: filteredApps.filter(app => app.status === 'Approved').length,
        rejected: filteredApps.filter(app => app.status === 'Rejected').length,
        underReview: filteredApps.filter(app => app.status === 'Under Review').length,
        onHold: filteredApps.filter(app => app.status === 'On Hold').length,
        totalFees: filteredApps.reduce((sum, app) => sum + app.totalFee, 0),
        averageFee: filteredApps.length > 0 ? filteredApps.reduce((sum, app) => sum + app.totalFee, 0) / filteredApps.length : 0
    };
    
    return stats;
}

// Search applications
function searchApplications(searchTerm) {
    const applications = getAllApplications();
    const term = searchTerm.toLowerCase();
    
    return applications.filter(app => 
        app.id.toLowerCase().includes(term) ||
        app.studentName.toLowerCase().includes(term) ||
        app.rollNumber.toLowerCase().includes(term) ||
        app.enrollmentNo.toLowerCase().includes(term) ||
        app.course.toLowerCase().includes(term)
    );
}

// Export applications to CSV
function exportApplicationsToCSV(applications) {
    const headers = [
        'Application ID', 'Student Name', 'Roll Number', 'Enrollment No', 
        'Course', 'Semester', 'Subjects', 'Fee', 'Status', 'Submission Date'
    ];
    
    let csv = headers.join(',') + '\n';
    
    applications.forEach(app => {
        const row = [
            app.id,
            app.studentName,
            app.rollNumber,
            app.enrollmentNo,
            app.course,
            app.semester,
            app.totalSubjects,
            app.totalFee,
            app.status,
            app.submissionDate
        ];
        csv += row.join(',') + '\n';
    });
    
    // Create download link
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', `applications_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    logFacultyActivity('export', 'Exported applications to CSV');
}

// Send email notification to student
function sendNotificationEmail(applicationId, type, message) {
    return new Promise((resolve, reject) => {
        const application = getApplicationById(applicationId);
        
        if (!application) {
            reject({ success: false, message: 'Application not found' });
            return;
        }
        
        // Simulate API call
        setTimeout(() => {
            logFacultyActivity('notification', `Sent ${type} notification for application ${applicationId}`);
            
            resolve({ 
                success: true, 
                message: `${type} notification sent to ${application.studentEmail}`
            });
        }, 1000);
    });
}

// Generate admit card
function generateAdmitCard(applicationId) {
    return new Promise((resolve, reject) => {
        const application = getApplicationById(applicationId);
        
        if (!application) {
            reject({ success: false, message: 'Application not found' });
            return;
        }
        
        if (application.status !== 'Approved') {
            reject({ success: false, message: 'Only approved applications can generate admit card' });
            return;
        }
        
        // Simulate API call
        setTimeout(() => {
            logFacultyActivity('admit_card', `Generated admit card for application ${applicationId}`);
            
            resolve({ 
                success: true, 
                message: 'Admit card generated successfully',
                admitCardUrl: '#' // In production, return actual URL
            });
        }, 1500);
    });
}

// Initialize demo data if needed
if (!localStorage.getItem('allApplications')) {
    saveApplications(getDemoApplications());
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getAllApplications,
        getApplicationById,
        updateApplicationStatus,
        addApplicationComment,
        bulkApproveApplications,
        bulkRejectApplications,
        getApplicationStatistics,
        searchApplications,
        exportApplicationsToCSV,
        sendNotificationEmail,
        generateAdmitCard
    };
}

if (!localStorage.getItem("facultyToken")) {
        window.location.href = "faculty-login.html";
      }

      // Load faculty data
      const facultyData = JSON.parse(
        localStorage.getItem("facultyData") || "{}",
      );
      document.getElementById("facultyName").textContent =
        facultyData.name || "Faculty";
      document.getElementById("facultyNameDisplay").textContent =
        facultyData.name || "Faculty";

      // Set initials
      if (facultyData.name) {
        const names = facultyData.name.split(" ");
        const initials =
          names.length >= 2
            ? names[0][0] + names[names.length - 1][0]
            : names[0][0];
        document.getElementById("facultyInitials").textContent =
          initials.toUpperCase();
      }

      // Update date and time
      function updateDateTime() {
        const now = new Date();
        const options = {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        };
        document.getElementById("currentDate").textContent =
          now.toLocaleDateString("en-IN", options);
        document.getElementById("currentTime").textContent =
          now.toLocaleTimeString("en-IN");
      }
      updateDateTime();
      setInterval(updateDateTime, 1000);

      // Profile dropdown toggle
      document
        .getElementById("profileBtn")
        .addEventListener("click", function (e) {
          e.stopPropagation();
          document.getElementById("profileMenu").classList.toggle("hidden");
        });

      // Close dropdown when clicking outside
      document.addEventListener("click", function () {
        document.getElementById("profileMenu").classList.add("hidden");
      });

      // Logout
      document
        .getElementById("logoutBtn")
        .addEventListener("click", function (e) {
          e.preventDefault();
          if (confirm("Are you sure you want to logout?")) {
            localStorage.removeItem("facultyToken");
            localStorage.removeItem("facultyData");
            showToast("Logged out successfully", "success");
            setTimeout(() => {
              window.location.href = "faculty-login.html";
            }, 1500);
          }
        });

      // Load demo statistics
      loadStatistics();
      loadRecentApplications();

      function loadStatistics() {
        // Get applications from localStorage or use demo data
        const applications = JSON.parse(
          localStorage.getItem("allApplications") || "[]",
        );

        // Demo data if no applications
        if (applications.length === 0) {
          document.getElementById("totalApplications").textContent = "24";
          document.getElementById("pendingApplications").textContent = "8";
          document.getElementById("approvedApplications").textContent = "14";
          document.getElementById("rejectedApplications").textContent = "2";
          document.getElementById("pendingCount").textContent = "8";
        } else {
          const pending = applications.filter(
            (app) => app.status === "Pending",
          ).length;
          const approved = applications.filter(
            (app) => app.status === "Approved",
          ).length;
          const rejected = applications.filter(
            (app) => app.status === "Rejected",
          ).length;

          document.getElementById("totalApplications").textContent =
            applications.length;
          document.getElementById("pendingApplications").textContent = pending;
          document.getElementById("approvedApplications").textContent =
            approved;
          document.getElementById("rejectedApplications").textContent =
            rejected;
          document.getElementById("pendingCount").textContent = pending;
        }
      }

      function loadRecentApplications() {
        // Demo data
        const demoApplications = [
          {
            id: "APP1737650001",
            studentName: "HARSHIT KUMAR SHARMA",
            rollNumber: "33019900604",
            course: "BCA",
            subjects: 3,
            date: "23/01/2026",
            status: "Pending",
          },
          {
            id: "APP1737650002",
            studentName: "RAHUL KUMAR",
            rollNumber: "33019900605",
            course: "BCA",
            subjects: 2,
            date: "23/01/2026",
            status: "Approved",
          },
          {
            id: "APP1737650003",
            studentName: "PRIYA SHARMA",
            rollNumber: "33019900606",
            course: "BCA",
            subjects: 4,
            date: "22/01/2026",
            status: "Pending",
          },
          {
            id: "APP1737650004",
            studentName: "AMIT VERMA",
            rollNumber: "33019900607",
            course: "MCA",
            subjects: 2,
            date: "22/01/2026",
            status: "Approved",
          },
          {
            id: "APP1737650005",
            studentName: "NEHA GUPTA",
            rollNumber: "33019900608",
            course: "BCA",
            subjects: 3,
            date: "21/01/2026",
            status: "Rejected",
          },
        ];

        const tableBody = document.getElementById("recentApplicationsTable");

        if (demoApplications.length === 0) {
          tableBody.innerHTML = `
                    <tr>
                        <td colspan="8" class="px-4 py-8 text-center text-gray-500">
                            <i class="fas fa-inbox text-4xl mb-2"></i>
                            <p>No applications found</p>
                        </td>
                    </tr>
                `;
          return;
        }

        let html = "";
        demoApplications.forEach((app) => {
          const statusColors = {
            Pending: "bg-yellow-100 text-yellow-800",
            Approved: "bg-green-100 text-green-800",
            Rejected: "bg-red-100 text-red-800",
            "Under Review": "bg-blue-100 text-blue-800",
          };

          html += `
                    <tr class="border-b border-gray-200 hover:bg-gray-50">
                        <td class="px-4 py-3 text-sm font-semibold text-gray-800">${app.id}</td>
                        <td class="px-4 py-3 text-sm text-gray-700">${app.studentName}</td>
                        <td class="px-4 py-3 text-sm text-gray-700">${app.rollNumber}</td>
                        <td class="px-4 py-3 text-sm text-gray-700">${app.course}</td>
                        <td class="px-4 py-3 text-sm text-gray-700">${app.subjects}</td>
                        <td class="px-4 py-3 text-sm text-gray-700">${app.date}</td>
                        <td class="px-4 py-3">
                            <span class="px-3 py-1 rounded-full text-xs font-semibold ${statusColors[app.status]}">
                                ${app.status}
                            </span>
                        </td>
                        <td class="px-4 py-3">
                            <a href="faculty-application-detail.html?id=${app.id}" class="text-blue-600 hover:text-blue-800 font-semibold text-sm">
                                View Details <i class="fas fa-arrow-right ml-1"></i>
                            </a>
                        </td>
                    </tr>
                `;
        });

        tableBody.innerHTML = html;
      }

      // Show welcome message
      setTimeout(() => {
        showToast(
          `Welcome back, ${facultyData.name || "Faculty"}!`,
          "info",
          3000,
        );
      }, 500);

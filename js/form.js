
      // CS Department Course-Branch mapping
      const courseBranches = {
        BCA: [
          "Computer Science",
          "Information Technology",
          "Data Science",
          "Cloud Computing & Cybersecurity",
        ],
        MCA: [
          "Computer Applications",
          "Software Engineering",
          "Data Science & Artificial Intelligence",
          "Cloud Computing",
          "Cyber Security",
        ],
        "B.Tech CSE": [
          "Computer Science & Engineering",
          "Artificial Intelligence & Machine Learning",
          "Data Science",
          "Cyber Security",
        ],
        "M.Tech CSE": [
          "Computer Science & Engineering",
          "Artificial Intelligence",
          "Machine Learning",
          "Data Science",
        ],
      };

      // Update branch dropdown when course changes
      document.getElementById("course").addEventListener("change", function () {
        const course = this.value;
        const branchSelect = document.getElementById("branch");

        // Clear existing options
        branchSelect.innerHTML =
          '<option value="">Select Branch/Specialization</option>';

        // Add branches for selected course
        if (course && courseBranches[course]) {
          courseBranches[course].forEach((branch) => {
            const option = document.createElement("option");
            option.value = branch;
            option.textContent = branch;
            branchSelect.appendChild(option);
          });
          branchSelect.disabled = false;
        } else {
          branchSelect.innerHTML =
            '<option value="">Select Course First</option>';
          branchSelect.disabled = true;
        }
      });

      // Initialize form with 3 rows for each subject type
      for (let i = 0; i < 3; i++) {
        addTheoryRow();
        addPracticalRow();
      }

      // Auto-capitalize name fields
      ["candidateName", "fatherName"].forEach((id) => {
        document.getElementById(id)?.addEventListener("input", function (e) {
          e.target.value = e.target.value.toUpperCase();
        });
      });

      // Restrict roll number to numbers only
      document.getElementById("rollNo").addEventListener("input", function (e) {
        this.value = this.value.replace(/[^0-9]/g, "");
        if (this.value.length > 11) {
          this.value = this.value.slice(0, 11);
        }
      });

      function nextStep(step) {
        // Validate current step before proceeding
        const currentStep = step - 1;
        const currentStepDiv = document.getElementById("step" + currentStep);
        const inputs = currentStepDiv.querySelectorAll(
          "input[required], select[required]",
        );

        let isValid = true;
        inputs.forEach((input) => {
          if (
            !input.value ||
            (input.type === "radio" &&
              !currentStepDiv.querySelector(
                `input[name="${input.name}"]:checked`,
              ))
          ) {
            isValid = false;
            input.classList.add("border-red-500");
          } else {
            input.classList.remove("border-red-500");
          }
        });

        // Special validation for roll number (11 digits)
        if (currentStep === 2) {
          const rollNo = document.getElementById("rollNo").value;
          if (!/^\d{11}$/.test(rollNo)) {
            isValid = false;
            document.getElementById("rollNo").classList.add("border-red-500");
            showMessage("Roll number must be exactly 11 digits", "error");
            return;
          }
        }

        // Special validation for step 3 (at least one subject must be selected)
        if (currentStep === 3) {
          const theoryChecked = document.querySelectorAll(
            ".theory-checkbox:checked",
          ).length;
          const practicalChecked = document.querySelectorAll(
            ".practical-checkbox:checked",
          ).length;

          if (theoryChecked === 0 && practicalChecked === 0) {
            isValid = false;
            showMessage("Please select at least one subject", "error");
            return;
          }
        }

        if (!isValid) {
          showMessage("Please fill all required fields", "error");
          return;
        }

        // Hide current step
        document
          .querySelectorAll(".form-step")
          .forEach((div) => div.classList.add("hidden"));

        // Show next step
        document.getElementById("step" + step).classList.remove("hidden");

        // Update progress
        updateProgress(step);

        // If final step, populate review
        if (step === 5) {
          populateReview();
        }

        // Scroll to top
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      function prevStep(step) {
        document
          .querySelectorAll(".form-step")
          .forEach((div) => div.classList.add("hidden"));
        document.getElementById("step" + step).classList.remove("hidden");
        updateProgress(step);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      function updateProgress(step) {
        for (let i = 1; i <= 5; i++) {
          const circle = document.getElementById("step" + i + "Circle");
          const text = document.getElementById("step" + i + "Text");

          if (i < step) {
            circle.className =
              "step-completed w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 font-bold";
            circle.innerHTML = '<i class="fas fa-check"></i>';
            text.className = "text-sm font-semibold text-green-600";
          } else if (i === step) {
            circle.className =
              "step-active w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 font-bold";
            circle.textContent = i;
            text.className = "text-sm font-semibold text-purple-600";
          } else {
            circle.className =
              "bg-gray-300 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 font-bold text-gray-600";
            circle.textContent = i;
            text.className = "text-sm text-gray-500";
          }
        }
      }

      function addTheoryRow() {
        const table = document.getElementById("theorySubjectsTable");
        const row = table.insertRow();
        row.innerHTML = `
                <td class="px-4 py-3 border-2 border-gray-300 text-center">
                    <input type="checkbox" class="w-5 h-5 theory-checkbox" onchange="calculateFee()">
                </td>
                <td class="px-4 py-3 border-2 border-gray-300">
                    <input type="text" class="w-full px-3 py-2 border border-gray-300 rounded uppercase theory-name" placeholder="Subject Name">
                </td>
                <td class="px-4 py-3 border-2 border-gray-300">
                    <input type="text" class="w-full px-3 py-2 border border-gray-300 rounded theory-code" placeholder="Code">
                </td>
            `;
      }

      function addPracticalRow() {
        const table = document.getElementById("practicalSubjectsTable");
        const row = table.insertRow();
        row.innerHTML = `
                <td class="px-4 py-3 border-2 border-gray-300 text-center">
                    <input type="checkbox" class="w-5 h-5 practical-checkbox" onchange="calculateFee()">
                </td>
                <td class="px-4 py-3 border-2 border-gray-300">
                    <input type="text" class="w-full px-3 py-2 border border-gray-300 rounded uppercase practical-name" placeholder="Subject Name">
                </td>
                <td class="px-4 py-3 border-2 border-gray-300">
                    <input type="text" class="w-full px-3 py-2 border border-gray-300 rounded practical-code" placeholder="Code">
                </td>
            `;
      }

      function calculateFee() {
        const theoryChecked = document.querySelectorAll(
          ".theory-checkbox:checked",
        ).length;
        const practicalChecked = document.querySelectorAll(
          ".practical-checkbox:checked",
        ).length;

        const theoryFee = theoryChecked * 500;
        const practicalFee = practicalChecked * 300;
        const totalFee = theoryFee + practicalFee;

        document.getElementById("theoryCount").textContent = theoryChecked;
        document.getElementById("practicalCount").textContent =
          practicalChecked;
        document.getElementById("theoryFee").textContent = theoryFee;
        document.getElementById("practicalFee").textContent = practicalFee;
        document.getElementById("totalFee").textContent = totalFee;
      }

      function populateReview() {
        const reviewContent = document.getElementById("reviewContent");

        // Get selected subjects
        const theorySubjects = [];
        document
          .querySelectorAll(".theory-checkbox:checked")
          .forEach((checkbox) => {
            const row = checkbox.closest("tr");
            const name = row.querySelector(".theory-name").value;
            const code = row.querySelector(".theory-code").value;
            if (name && code) theorySubjects.push({ name, code });
          });

        const practicalSubjects = [];
        document
          .querySelectorAll(".practical-checkbox:checked")
          .forEach((checkbox) => {
            const row = checkbox.closest("tr");
            const name = row.querySelector(".practical-name").value;
            const code = row.querySelector(".practical-code").value;
            if (name && code) practicalSubjects.push({ name, code });
          });

        reviewContent.innerHTML = `
                <div class="bg-gray-50 border border-gray-300 rounded-lg p-6">
                    <h3 class="font-bold text-lg mb-4 text-gray-800">Academic Details</h3>
                    <div class="grid md:grid-cols-2 gap-4 text-sm">
                        <p><strong>Course:</strong> ${document.getElementById("course").value}</p>
                        <p><strong>Session:</strong> ${document.getElementById("session").value}</p>
                        <p><strong>Branch:</strong> ${document.getElementById("branch").value}</p>
                        <p><strong>Year:</strong> ${document.getElementById("year").value}</p>
                        <p><strong>Semester:</strong> ${document.getElementById("semester").value}</p>
                        <p><strong>Status:</strong> ${document.querySelector('input[name="status"]:checked')?.value}</p>
                    </div>
                </div>

                <div class="bg-gray-50 border border-gray-300 rounded-lg p-6">
                    <h3 class="font-bold text-lg mb-4 text-gray-800">Personal Information</h3>
                    <div class="grid md:grid-cols-2 gap-4 text-sm">
                        <p><strong>Name:</strong> ${document.getElementById("candidateName").value}</p>
                        <p><strong>Father's Name:</strong> ${document.getElementById("fatherName").value}</p>
                        <p><strong>Date of Birth:</strong> ${document.getElementById("dob").value}</p>
                        <p><strong>Gender:</strong> ${document.querySelector('input[name="gender"]:checked')?.value}</p>
                        <p><strong>Category:</strong> ${document.querySelector('input[name="category"]:checked')?.value}</p>
                        <p><strong>Year of Admission:</strong> ${document.getElementById("admissionYear").value}</p>
                        <p><strong>Enrollment No:</strong> ${document.getElementById("enrollmentNo").value}</p>
                        <p><strong>Roll Number:</strong> ${document.getElementById("rollNo").value}</p>
                    </div>
                </div>

                <div class="bg-gray-50 border border-gray-300 rounded-lg p-6">
                    <h3 class="font-bold text-lg mb-4 text-gray-800">Selected Subjects</h3>
                    ${
                      theorySubjects.length > 0
                        ? `
                        <div class="mb-4">
                            <p class="font-semibold text-green-700 mb-2">Theory Subjects (${theorySubjects.length})</p>
                            <ul class="list-disc list-inside text-sm space-y-1">
                                ${theorySubjects.map((s) => `<li>${s.name} (${s.code})</li>`).join("")}
                            </ul>
                        </div>
                    `
                        : ""
                    }
                    ${
                      practicalSubjects.length > 0
                        ? `
                        <div>
                            <p class="font-semibold text-purple-700 mb-2">Practical Subjects (${practicalSubjects.length})</p>
                            <ul class="list-disc list-inside text-sm space-y-1">
                                ${practicalSubjects.map((s) => `<li>${s.name} (${s.code})</li>`).join("")}
                            </ul>
                        </div>
                    `
                        : ""
                    }
                </div>

                <div class="bg-gray-50 border border-gray-300 rounded-lg p-6">
                    <h3 class="font-bold text-lg mb-4 text-gray-800">Contact Details</h3>
                    <div class="grid md:grid-cols-2 gap-4 text-sm">
                        <p><strong>Student Mobile:</strong> ${document.getElementById("studentMobile").value}</p>
                        <p><strong>Email:</strong> ${document.getElementById("studentEmail").value}</p>
                        <p><strong>Father's Mobile:</strong> ${document.getElementById("fatherMobile").value || "Not provided"}</p>
                    </div>
                </div>

                <div class="bg-green-50 border-2 border-green-300 rounded-lg p-6">
                    <h3 class="font-bold text-lg mb-3 text-green-800">Fee Summary</h3>
                    <div class="space-y-2 text-green-800">
                        <p>Theory Subjects: ${theorySubjects.length} × ₹500 = ₹${theorySubjects.length * 500}</p>
                        <p>Practical Subjects: ${practicalSubjects.length} × ₹300 = ₹${practicalSubjects.length * 300}</p>
                        <hr class="border-green-300">
                        <p class="text-xl font-bold">Total Payable: ₹${theorySubjects.length * 500 + practicalSubjects.length * 300}</p>
                    </div>
                </div>
            `;
      }

      function showMessage(message, type) {
        const messageDiv = document.getElementById("message");
        messageDiv.textContent = message;
        messageDiv.className = `mb-6 p-4 rounded-lg ${type === "error" ? "bg-red-100 text-red-800 border border-red-300" : "bg-green-100 text-green-800 border border-green-300"}`;
        messageDiv.classList.remove("hidden");

        setTimeout(() => {
          messageDiv.classList.add("hidden");
        }, 5000);
      }

      // Form submission
      document
        .getElementById("carryOverForm")
        .addEventListener("submit", function (e) {
          e.preventDefault();

          if (!document.getElementById("declaration").checked) {
            showMessage("Please accept the declaration to proceed", "error");
            return;
          }

          // Collect form data
          const formData = {
            // Academic Details
            course: document.getElementById("course").value,
            session: document.getElementById("session").value,
            branch: document.getElementById("branch").value,
            year: document.getElementById("year").value,
            semester: document.getElementById("semester").value,
            status: document.querySelector('input[name="status"]:checked')
              ?.value,

            // Personal Information
            candidateName: document.getElementById("candidateName").value,
            fatherName: document.getElementById("fatherName").value,
            dob: document.getElementById("dob").value,
            gender: document.querySelector('input[name="gender"]:checked')
              ?.value,
            category: document.querySelector('input[name="category"]:checked')
              ?.value,
            admissionYear: document.getElementById("admissionYear").value,
            enrollmentNo: document.getElementById("enrollmentNo").value,
            rollNo: document.getElementById("rollNo").value,

            // Contact Details
            studentMobile: document.getElementById("studentMobile").value,
            studentEmail: document.getElementById("studentEmail").value,
            fatherMobile: document.getElementById("fatherMobile").value,

            // Subjects
            theorySubjects: [],
            practicalSubjects: [],

            // Fee
            totalFee: document.getElementById("totalFee").textContent,
            submissionDate: new Date().toISOString(),
          };

          // Get selected subjects
          document
            .querySelectorAll(".theory-checkbox:checked")
            .forEach((checkbox) => {
              const row = checkbox.closest("tr");
              const name = row.querySelector(".theory-name").value;
              const code = row.querySelector(".theory-code").value;
              if (name && code) {
                formData.theorySubjects.push({ name, code, fee: 500 });
              }
            });

          document
            .querySelectorAll(".practical-checkbox:checked")
            .forEach((checkbox) => {
              const row = checkbox.closest("tr");
              const name = row.querySelector(".practical-name").value;
              const code = row.querySelector(".practical-code").value;
              if (name && code) {
                formData.practicalSubjects.push({ name, code, fee: 300 });
              }
            });

          // Save to localStorage
          localStorage.setItem("carryOverFormData", JSON.stringify(formData));

          // Generate application ID
          const applicationId = "APP" + Date.now();
          localStorage.setItem("currentApplicationId", applicationId);

          // Show success message and redirect to payment
          showMessage(
            "Form submitted successfully! Redirecting to payment...",
            "success",
          );

          setTimeout(() => {
            window.location.href = "payment.html";
          }, 2000);
        });
   
 
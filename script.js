
function login(event) {
    event.preventDefault();

    // Demo login: no actual authentication
    window.location.href = "dashboard.html";
}

function showRegister(event) {
    event.preventDefault();

    alert("Registration page will be available soon!");
}


function toggleEdit() {

    const fields = document.querySelectorAll(
        ".profile-card input, .profile-card textarea"
    );

    const button = document.querySelector(".edit-btn");

    const isEditing = button.classList.toggle("editing");

    fields.forEach(field => {
        field.disabled = !isEditing;
    });

    if (isEditing) {
        button.innerHTML =
            '<i class="bi bi-check-circle"></i> Save Profile';
    } else {
        button.innerHTML =
            '<i class="bi bi-pencil-square"></i> Edit Profile';
        alert("Profile changes saved for this demo!");
    }
}


function registerEvent(eventName) {
    alert("You have successfully registered for: " + eventName);
}



function applyJob(jobName) {
    alert("You selected: " + jobName +
          "\n\nThank you for your interest!");
}

function filterJobs() {

    const searchValue = document
        .getElementById("jobSearch")
        .value.toLowerCase();

    const selectedType = document
        .getElementById("jobType")
        .value;

    const jobCards = document.querySelectorAll(".job-card");

    let visibleCount = 0;

    jobCards.forEach(card => {

        const jobText = card.innerText.toLowerCase();
        const jobType = card.dataset.type;

        const matchesSearch = jobText.includes(searchValue);

        const matchesType =
            selectedType === "all" || jobType === selectedType;

        if (matchesSearch && matchesType) {
            card.style.display = "flex";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    document.getElementById("noJobs").style.display =
        visibleCount === 0 ? "block" : "none";
}



function submitContribution(event) {

    event.preventDefault();

    const name = document.getElementById("contributorName").value;
    const type = document.getElementById("contributionType").value;
    const amount = document.getElementById("contributionAmount").value;

    const formattedAmount = amount
        ? "₹" + Number(amount).toLocaleString("en-IN")
        : "Not applicable";

    const newRow = document.createElement("tr");

    newRow.innerHTML = `
        <td>${name}</td>
        <td>${type}</td>
        <td>${formattedAmount}</td>
        <td><span class="status-success">Submitted</span></td>
    `;

    document.getElementById("historyBody").prepend(newRow);

    alert("Thank you for your contribution!");

    document.getElementById("contributionForm").reset();
}

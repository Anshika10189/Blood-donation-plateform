// Get donors from localStorage
let donors = JSON.parse(localStorage.getItem("donors")) || [];

// Show existing donors when page loads
displayDonors();

document.getElementById("donorForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const donor = {
        name: e.target.name.value,
        email: e.target.email.value,
        phone: e.target.phone.value,
        city: e.target.city.value,
        bloodGroup: e.target.bloodGroup.value
    };

    donors.push(donor);

    // Save to localStorage
    localStorage.setItem("donors", JSON.stringify(donors));

    document.getElementById("successMessage").textContent =
        "Registration Successful!";

    displayDonors();

    e.target.reset();
});

function displayDonors() {

    const donorList = document.getElementById("donorList");

    donorList.innerHTML = "";

    donors.forEach((donor) => {

        donorList.innerHTML += `
        <div class="donor-card">
            <h3>${donor.name}</h3>
            <p>🩸 ${donor.bloodGroup}</p>
            <p>📍 ${donor.city}</p>
            <p>📞 ${donor.phone}</p>
        </div>
        `;

    });

}
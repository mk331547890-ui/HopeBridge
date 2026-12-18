
// DISPLAY CURRENT YEAR
document.querySelectorAll(".currentYear, #currentYear").forEach(function(element) {
    element.textContent = new Date().getFullYear();
});

// MOBILE NAVIGATION
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        const navbar = document.querySelector(".navbar-collapse");

        if (navbar && navbar.classList.contains("show")) {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbar);
            bsCollapse.hide();
        }
    });
});


/* DONATION FORM */

const donationForm = document.getElementById("donationForm");

if (donationForm) {

    donationForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const donateButton = document.getElementById("donateButton");
        const donationStatus = document.getElementById("donationStatus");

        const donationData = {
            donorName: document.getElementById("donorName").value.trim(),
            email: document.getElementById("donorEmail").value.trim(),
            amount: Number(document.getElementById("donationAmount").value),
            purpose: document.getElementById("donationPurpose").value,
            message: document.getElementById("donationMessage").value.trim()
        };

        donateButton.disabled = true;
        donateButton.textContent = "Submitting...";
        donationStatus.textContent = "";

        try {

            const response = await fetch("http://localhost:5000/api/donations", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(donationData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Donation failed.");
            }

            donationStatus.textContent = result.message;
            donationStatus.className = "mt-3 text-center text-success fw-bold";

            donationForm.reset();

        } catch (error) {

            donationStatus.textContent = error.message || "Unable to submit donation.";
            donationStatus.className = "mt-3 text-center text-danger fw-bold";

        } finally {

            donateButton.disabled = false;
            donateButton.textContent = "Submit Donation";

        }

    });

}


/* CONTACT FORM */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const contactStatus = document.getElementById("contactStatus");

        const contactData = {
            name: document.getElementById("contactName").value.trim(),
            email: document.getElementById("contactEmail").value.trim(),
            subject: document.getElementById("contactSubject").value.trim(),
            message: document.getElementById("contactMessage").value.trim()
        };

        contactStatus.textContent = "Sending...";

        try {

            const response = await fetch("http://localhost:5000/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(contactData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Message could not be sent.");
            }

            contactStatus.textContent = result.message || "Message sent successfully!";
            contactStatus.className = "mt-3 text-center text-success fw-bold";

            contactForm.reset();

        } catch (error) {

            contactStatus.textContent = error.message || "Unable to send message.";
            contactStatus.className = "mt-3 text-center text-danger fw-bold";

        }

    });

}

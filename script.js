
// MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav a").forEach((link) => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
    });
});



 // AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// CONTACT FORM - FORMSPREE

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    const formStatus = document.getElementById("form-status");
    const submitButton = contactForm.querySelector('button[type="submit"]');

    contactForm.addEventListener("submit", async function (event) {

        // Prevent email app or default browser submission
        event.preventDefault();
        event.stopPropagation();

        const originalButtonText = submitButton.textContent;

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        formStatus.textContent = "";

        try {

            const response = await fetch(
                "https://formspree.io/f/mrpkqaog",
                {
                    method: "POST",
                    body: new FormData(contactForm),
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );

            if (response.ok) {

                formStatus.textContent =
                    "Thank you! Your enquiry has been sent successfully. We'll be in touch soon.";

                contactForm.reset();

            } else {

                const result = await response.json();

                formStatus.textContent =
                    result.errors
                        ? result.errors.map(error => error.message).join(", ")
                        : "Sorry, your enquiry could not be sent. Please try again.";

            }

        } catch (error) {

            formStatus.textContent =
                "Unable to send your enquiry. Please check your internet connection and try again.";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;

        }

    });

}

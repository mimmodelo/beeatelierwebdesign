// CONTACT FORM - FORMSPREE

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitButton = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const originalButtonText = submitButton.textContent;

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    formStatus.textContent = "";

    try {

        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {

            formStatus.textContent =
                "Thank you! Your enquiry has been sent successfully. We'll be in touch soon.";

            contactForm.reset();

        } else {

            formStatus.textContent =
                "Sorry, we couldn't send your enquiry. Please try again.";

        }

    } catch (error) {

        formStatus.textContent =
            "Something went wrong. Please check your connection and try again.";

    }

    submitButton.disabled = false;
    submitButton.textContent = originalButtonText;

});

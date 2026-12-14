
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

document.getElementById("year").textContent =
    new Date().getFullYear();


// CONTACT FORM - FORMSUBMIT

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitButton = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const originalButtonText = submitButton.textContent;

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    const formData = new FormData(contactForm);

    formData.append("_subject", "New Website Enquiry - Bee Atelier");
    formData.append("_captcha", "false");
    formData.append("_template", "table");

    try {

        const response = await fetch(
            "https://formsubmit.co/ajax/YOUR_EMAIL@example.com",
            {
                method: "POST",
                body: formData
            }
        );

        const result = await response.json();

        if (result.success === "true" || result.success === true) {

            formStatus.textContent =
                "Thank you! Your enquiry has been sent successfully. I'll be in touch soon.";

            contactForm.reset();

        } else {

            throw new Error("Form submission failed.");

        }

    } catch (error) {

        formStatus.textContent =
            "Sorry, something went wrong. Please try again.";

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;

    }

});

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


// CONTACT FORM

document.getElementById("contact-form").addEventListener("submit", (event) => {

    event.preventDefault();

    const form = event.currentTarget;

    const data = new FormData(form);

    const subject = encodeURIComponent(
        `Website enquiry from ${data.get("name")}`
    );

    const body = encodeURIComponent(

        `Name: ${data.get("name")}
Email: ${data.get("email")}
Business: ${data.get("business") || "Not provided"}
Service: ${data.get("service") || "Not selected"}

Project details:
${data.get("message")}`

    );

    document.getElementById("form-status").textContent =
        "Your email app should open with your enquiry. Please send the email to complete your request.";

    window.location.href =
        `mailto:hello@yourdomain.com?subject=${subject}&body=${body}`;

});

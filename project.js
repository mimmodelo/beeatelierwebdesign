
/* =========================================
   BEE ATELIER — PROJECT PAGE CONTENT
   ========================================= */

const projects = {

    atelier: {
        category: "01 / Luxury Jewellery",
        title: "Atelier Étoile",
        tagline: "Elegance in every detail.",
        description:
            "A luxury jewellery website concept created to celebrate craftsmanship, timeless beauty and the art of fine jewellery.",

        concept:
            "Atelier Étoile explores how a refined digital experience can communicate the beauty of handcrafted jewellery. The design pairs warm neutral tones, elegant typography and editorial-inspired layouts to create a sophisticated online boutique.",

        features: [
            "Elegant jewellery brand presentation",
            "Editorial product showcase",
            "Refined collection navigation",
            "Online shopping experience",
            "Responsive desktop and mobile layout"
        ],

        colors: ["#211b17", "#614633", "#98724e", "#d6bd9e", "#f4e5d1"],

        address: "atelier-etoile.com",
        brand: "ATELIER ÉTOILE",
        label: "THE ART OF FINE JEWELLERY",
        heading: "Jewellery that tells a story.",
        subtitle: "Timeless pieces. Thoughtfully crafted.",
        button: "EXPLORE THE COLLECTION",

        theme: "theme-atelier"
    },

    soma: {
        category: "02 / Wellness & Lifestyle",
        title: "Soma Wellness",
        tagline: "A space to restore and reconnect.",
        description:
            "A wellness website concept designed to communicate calm, balance and a welcoming approach to everyday wellbeing.",

        concept:
            "Soma Wellness is inspired by the feeling of entering a peaceful retreat. Soft sage tones, organic visual elements and an uncluttered layout create a welcoming digital environment that allows visitors to explore services and discover the brand.",

        features: [
            "Calm and welcoming brand introduction",
            "Wellness service presentation",
            "Intuitive service navigation",
            "Appointment booking concept",
            "Responsive desktop and mobile layout"
        ],

        colors: ["#687460", "#a5a994", "#d9d3c2", "#e6dfca", "#fffdf6"],

        address: "soma-wellness.com",
        brand: "SOMA",
        label: "A MOMENT FOR YOURSELF",
        heading: "Find your natural balance.",
        subtitle: "Wellness begins with making space for you.",
        button: "DISCOVER OUR APPROACH",

        theme: "theme-soma"
    },

    form: {
        category: "03 / Creative & Design",
        title: "Form & Field",
        tagline: "Where ideas take shape.",
        description:
            "A contemporary creative studio website concept exploring thoughtful typography, visual storytelling and modern design.",

        concept:
            "Form & Field is a creative direction built around simplicity and expression. A structured layout, understated colour palette and confident typography establish a distinctive visual identity while allowing creative work to take centre stage.",

        features: [
            "Distinctive creative brand identity",
            "Editorial-inspired website layout",
            "Portfolio and project presentation",
            "Service and studio information",
            "Responsive desktop and mobile layout"
        ],

        colors: ["#4b453d", "#746959", "#a18d74", "#c1ad94", "#f8f2e9"],

        address: "formandfield.com",
        brand: "FORM & FIELD",
        label: "INDEPENDENT CREATIVE STUDIO",
        heading: "Ideas made tangible.",
        subtitle: "Thoughtful design for meaningful brands.",
        button: "EXPLORE OUR WORK",

        theme: "theme-form"
    }

};


// GET SELECTED PROJECT

const params = new URLSearchParams(window.location.search);
const selectedProject = params.get("project");

const project = projects[selectedProject];


// HANDLE INVALID PROJECT

if (!project) {

    document.getElementById("project-content").innerHTML = `
        <section class="project-hero">
            <p class="eyebrow">BEE ATELIER</p>
            <h1>Project not found.</h1>
            <p class="project-intro">
                The selected project could not be found.
            </p>
            <a href="index.html#work" class="button button-gold">
                Return to Portfolio →
            </a>
        </section>
    `;

} else {

    // PAGE TITLE

    document.title = `${project.title} | BEE ATELIER`;

    // PROJECT INFORMATION

    document.getElementById("project-category").textContent =
        project.category;

    document.getElementById("project-title").textContent =
        project.title;

    document.getElementById("project-tagline").textContent =
        project.tagline;

    document.getElementById("project-description").textContent =
        project.description;

    document.getElementById("project-concept").textContent =
        project.concept;


    // WEBSITE PREVIEW

    document.getElementById("preview-address").textContent =
        project.address;

    document.getElementById("preview-brand").textContent =
        project.brand;

    document.getElementById("preview-label").textContent =
        project.label;

    document.getElementById("preview-heading").textContent =
        project.heading;

    document.getElementById("preview-subtitle").textContent =
        project.subtitle;

    document.getElementById("preview-button").textContent =
        project.button;

    document.getElementById("project-preview").classList.add(
        project.theme
    );


    // DESIGN FEATURES

    document.getElementById("project-features").innerHTML =
        project.features.map((feature, index) => `
            <div class="feature-item">
                <span>0${index + 1}</span>
                ${feature}
            </div>
        `).join("");


    // COLOUR PALETTE

    document.getElementById("project-palette").innerHTML =
        project.colors.map(color => `
            <div
                class="palette-swatch"
                style="background-color: ${color}"
                title="${color}">
            </div>
        `).join("");

}


// FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

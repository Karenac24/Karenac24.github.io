/* ==================================================
   KAREN CONTRERAS PORTFOLIO WEBSITE
   FINAL SCRIPT.JS
================================================== */

/* ==================================================
   MOBILE NAVIGATION MENU
================================================== */

const menuButton = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const expanded =
            menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute(
            "aria-expanded",
            !expanded
        );
    });

    const navItems =
        document.querySelectorAll(".nav-links a");

    navItems.forEach(item => {

        item.addEventListener("click", () => {

            if (window.innerWidth < 768) {

                navLinks.classList.remove("active");

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }
        });
    });
}

/* ==================================================
   DARK / LIGHT THEME TOGGLE
================================================== */

const themeButton =
    document.getElementById("theme-toggle");

let currentTheme =
    localStorage.getItem("theme") || "light";

if (currentTheme === "dark") {

    document.body.classList.add("dark-mode");
}

function toggleTheme() {

    document.body.classList.toggle("dark-mode");

    currentTheme =
        document.body.classList.contains("dark-mode")
            ? "dark"
            : "light";

    localStorage.setItem(
        "theme",
        currentTheme
    );
}

if (themeButton) {

    themeButton.addEventListener(
        "click",
        toggleTheme
    );
}

/* ==================================================
   PROJECT DATA
================================================== */

const projects = [

    {
        title:
            "Assignment 1 - HTML5 and CSS3 Web Design",

        image:
            "project1.jpg",

        description:
            "Built a complete webpage demonstrating HTML5 semantic structure and CSS3 styling techniques. The project included page layout design, typography, navigation menus, visual styling, and responsive web design fundamentals."
    },

    {
        title:
            "Assignment 2 - Accessible and Interactive Website Development",

        image:
            "project2.jpg",

        description:
            "Developed an accessible website following modern web standards. Features included semantic HTML, keyboard navigation, accessibility improvements, responsive layouts, form controls, and interactive user interface components."
    },

    {
        title:
            "Lab 11 - AI-Assisted Web Development and Frontend Debugging",

        image:
            "project3.jpg",

        description:
            "Used AI-assisted development tools to create and troubleshoot frontend code. Focused on debugging HTML, CSS, and JavaScript while improving website functionality, usability, responsiveness, and performance."
    }

];

/* ==================================================
   JSON REQUIREMENT
================================================== */

const projectsJSON =
    JSON.stringify(projects);

const parsedProjects =
    JSON.parse(projectsJSON);

/* ==================================================
   PROJECT GALLERY
================================================== */

const gallery =
    document.getElementById("project-gallery");

function createProjectCard(project) {

    const card =
        document.createElement("article");

    card.classList.add("project-card");

    card.innerHTML = `
        <img
            src="${project.image}"
            alt="${project.title} screenshot"
            loading="lazy">

        <h3>
            ${project.title}
        </h3>

        <p>
            ${project.description}
        </p>
    `;

    return card;
}

function displayProjects() {

    if (!gallery) {
        return;
    }

    parsedProjects.forEach(project => {

        const card =
            createProjectCard(project);

        gallery.appendChild(card);
    });
}

displayProjects();

/* ==================================================
   FOOTER YEAR
================================================== */

const currentYear =
    document.getElementById("current-year");

if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();
}

/* ==================================================
   FEEDBACK FUNCTION
================================================== */

function showFeedback(message, color) {

    const feedback =
        document.getElementById("form-feedback");

    if (!feedback) {
        return;
    }

    feedback.textContent = message;
    feedback.style.color = color;
}

/* ==================================================
   EMAIL VALIDATION
================================================== */

function isValidEmail(email) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);
}

/* ==================================================
   CONTACT FORM VALIDATION
================================================== */

const contactForm =
    document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener(
        "submit",

        function (event) {

            event.preventDefault();

            const name =
                document
                    .getElementById("name")
                    .value
                    .trim();

            const email =
                document
                    .getElementById("email")
                    .value
                    .trim();

            const message =
                document
                    .getElementById("message")
                    .value
                    .trim();

            if (name.length < 2) {

                showFeedback(
                    "Please enter a valid name with at least 2 characters.",
                    "red"
                );

                return;
            }

            if (!isValidEmail(email)) {

                showFeedback(
                    "Please enter a valid email address.",
                    "red"
                );

                return;
            }

            if (message.length < 10) {

                showFeedback(
                    "Message must contain at least 10 characters.",
                    "red"
                );

                return;
            }

            showFeedback(
                "Thank you! Your message has been submitted successfully.",
                "green"
            );

            contactForm.reset();
        }
    );
}

/* ==================================================
   PAGE LOAD CONFIRMATION
================================================== */

console.log(
    "Karen Contreras Portfolio Loaded Successfully"
);


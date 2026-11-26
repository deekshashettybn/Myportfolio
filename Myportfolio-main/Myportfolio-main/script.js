
"use strict";

/* ========================================
   PERSONAL LINKS
   Update this section with your real links
======================================== */

const personalLinks = {

    linkedin: "https://www.linkedin.com/in/deeksha-shetty-bn-b63a81296/",

    publication: "",

    heartProject: "",

    vaccinationProject: "",

    certificates: {

        ibm: "",

        infosys: "",

        social: "",

        hci: "",

        softskills: ""

    }

};

/* ========================================
   DYNAMIC YEAR
======================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* ========================================
   OPTIONAL LINKS
======================================== */

function enableLink(element, url) {

    if (!element || !url) {
        return;
    }

    element.href = url;
    element.target = "_blank";
    element.rel = "noopener noreferrer";
    element.hidden = false;

}

document.querySelectorAll("[data-linkedin]").forEach(link => {

    enableLink(link, personalLinks.linkedin);

});

enableLink(
    document.querySelector("[data-publication]"),
    personalLinks.publication
);

document.querySelectorAll("[data-certificate]").forEach(link => {

    const certificateName = link.dataset.certificate;

    enableLink(
        link,
        personalLinks.certificates[certificateName]
    );

});


/* ========================================
   DARK / LIGHT MODE
======================================== */

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {

    const isDark = theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);

    themeToggle.innerHTML = isDark
        ? '<i class="fa-regular fa-sun"></i>'
        : '<i class="fa-regular fa-moon"></i>';

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

}

let savedTheme = "light";

try {

    savedTheme = localStorage.getItem("portfolioTheme") || "light";

} catch (error) {

    console.warn("Theme storage is unavailable.");

}

applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {

    const newTheme = document.body.classList.contains("dark-mode")
        ? "light"
        : "dark";

    applyTheme(newTheme);

    try {

        localStorage.setItem("portfolioTheme", newTheme);

    } catch (error) {

        console.warn("Unable to save theme preference.");

    }

});


/* ========================================
   MOBILE NAVIGATION
======================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {

    navLinks.classList.toggle("open", open);

    menuToggle.setAttribute(
        "aria-expanded",
        String(open)
    );

    menuToggle.setAttribute(
        "aria-label",
        open ? "Close navigation" : "Open navigation"
    );

    menuToggle.innerHTML = open
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

}

menuToggle.addEventListener("click", () => {

    setMenu(!navLinks.classList.contains("open"));

});

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        setMenu(false);

    });

});

document.addEventListener("click", event => {

    if (
        navLinks.classList.contains("open") &&
        !event.target.closest(".navbar")
    ) {

        setMenu(false);

    }

});

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        navLinks.classList.contains("open")
    ) {

        setMenu(false);
        menuToggle.focus();

    }

});

window.addEventListener("resize", () => {

    if (window.innerWidth > 850) {

        setMenu(false);

    }

});


/* ========================================
   SCROLL REVEAL ANIMATION
======================================== */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    document.body.classList.add("js-ready");

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.06
        }

    );

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}


/* ========================================
   ACTIVE NAVIGATION ON SCROLL
======================================== */

const sections = Array.from(
    document.querySelectorAll("main section[id]")
);

const navigationLinks = document.querySelectorAll(".nav-link");

function updateActiveNavigation() {

    let currentSection = "home";

    const scrollPosition = window.scrollY + 140;

    sections.forEach(section => {

        if (section.offsetTop <= scrollPosition) {

            currentSection = section.id;

        }

    });

    // Research does not have a separate navbar link.
    if (currentSection === "research") {

        currentSection = "projects";

    }

    navigationLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === "#" + currentSection;

        link.classList.toggle("active", isActive);

        if (isActive) {

            link.setAttribute("aria-current", "location");

        } else {

            link.removeAttribute("aria-current");

        }

    });

}


/* ========================================
   BACK TO TOP BUTTON
======================================== */

const backToTop = document.getElementById("backToTop");

function handleScroll() {

    backToTop.hidden = window.scrollY < 500;

    updateActiveNavigation();

}

window.addEventListener("scroll", handleScroll, {
    passive: true
});

handleScroll();

backToTop.addEventListener("click", () => {

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({

        top: 0,

        behavior: reduceMotion ? "instant" : "smooth"

    });

});


/* ========================================
   PROJECT FILTERING
======================================== */

const filterButtons = document.querySelectorAll(".filter-btn");

const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;

        filterButtons.forEach(filterButton => {

            filterButton.classList.remove("active");

            filterButton.setAttribute(
                "aria-pressed",
                "false"
            );

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

        projectCards.forEach(card => {

            const category = card.dataset.category;

            const shouldDisplay =
                selectedCategory === "all" ||
                selectedCategory === category;

            card.hidden = !shouldDisplay;

            if (shouldDisplay) {

                card.classList.add("visible");

            }

        });

    });

});


/* ========================================
   PROJECT DETAILS
======================================== */

const projects = {

    heart: {

        type: "Major Project | Quantum Machine Learning",

        title: "Hybrid Quantum–Classical Approach for Early Heart Disease Prediction",

        description:

            "A Python-based heart disease classification pipeline that integrates quantum and classical machine learning techniques to explore early disease prediction using clinical data.",

        features: [

            "Worked with 270 dataset records and 13 clinical input features.",

            "Implemented data preprocessing and feature selection.",

            "Applied Principal Component Analysis (PCA) for dimensionality reduction.",

            "Implemented quantum feature mapping and Fidelity Quantum Kernel.",

            "Integrated Quantum SVM, Random Forest and Gradient Boosting predictions into a hybrid model.",

            "Achieved 88.89% test accuracy and 91.25% ROC-AUC in the project evaluation.",

            "Evaluated model performance using precision, recall, F1-score, specificity and confusion matrix."

        ],

        note:

            "This is an academic machine learning project. Its reported evaluation results do not establish clinical reliability or suitability for medical diagnosis.",

        technologies: [

            "Python",

            "Scikit-learn",

            "Quantum SVM",

            "Quantum Kernel",

            "Random Forest",

            "Gradient Boosting",

            "PCA"

        ],

        github: personalLinks.heartProject,

        live: ""

    },

    vaccination: {

        type: "Mini Project | Full-Stack Web Development",

        title: "Smart E-Vaccination Management and Automated Reminder System",

        description:

            "A web-based application for managing vaccination information and supporting automated reminders. The project aims to simplify vaccination record management through a digital platform.",

        features: [

            "Developed a web-based vaccination management application.",

            "Designed interfaces for managing vaccination information.",

            "Implemented application logic using JavaScript.",

            "Developed backend functionality using Node.js and Express.js.",

            "Used MongoDB for data storage.",

            "Included functionality supporting automated vaccination reminders."

        ],

        note: "",

        technologies: [

            "HTML",

            "CSS",

            "JavaScript",

            "Node.js",

            "Express.js",

            "MongoDB"

        ],

        github: personalLinks.vaccinationProject,

        live: ""

    },

    portfolio: {

        type: "Personal Project | Web Development",

        title: "Personal Portfolio Website",

        description:

            "A responsive personal portfolio website designed to present my professional profile, academic achievements, projects, certifications and technical skills.",

        features: [

            "Developed using HTML, CSS and JavaScript.",

            "Designed a minimal and responsive user interface.",

            "Implemented light and dark theme switching.",

            "Added project filtering and interactive project detail dialogs.",

            "Integrated resume download and professional contact links.",

            "Hosted using GitHub Pages."

        ],

        note: "",

        technologies: [

            "HTML",

            "CSS",

            "JavaScript",

            "Git",

            "GitHub Pages"

        ],

        github: "https://github.com/deekshashettybn/Myportfolio",

        live: "https://deekshashettybn.github.io/Myportfolio/"

    }

};


/* ========================================
   PROJECT MODAL
======================================== */

const projectModal = document.getElementById("projectModal");

const modalContent = document.getElementById("modalContent");

const modalClose = document.getElementById("modalClose");

let lastProjectButton = null;

function createElement(tag, text, className) {

    const element = document.createElement(tag);

    if (text) {

        element.textContent = text;

    }

    if (className) {

        element.className = className;

    }

    return element;

}

function createExternalButton(text, url, className) {

    const link = createElement("a", text, className);

    link.href = url;

    link.target = "_blank";

    link.rel = "noopener noreferrer";

    return link;

}

function openProject(projectName) {

    const project = projects[projectName];

    if (!project) {

        return;

    }

    modalContent.replaceChildren();

    const type = createElement("span", project.type, "tag");

    const title = createElement("h2", project.title);

    title.id = "modalTitle";

    projectModal.setAttribute(
        "aria-labelledby",
        "modalTitle"
    );

    const description = createElement(
        "p",
        project.description
    );

    const featuresHeading = createElement(
        "h3",
        "Key Features & Implementation"
    );

    const featuresList = createElement("ul");

    project.features.forEach(feature => {

        featuresList.appendChild(
            createElement("li", feature)
        );

    });

    modalContent.append(
        type,
        title,
        description,
        featuresHeading,
        featuresList
    );

    if (project.note) {

        const note = createElement("p", project.note);

        note.style.marginTop = "15px";

        modalContent.appendChild(note);

    }

    const technologiesHeading = createElement(
        "h3",
        "Technologies Used"
    );

    const technologies = createElement("div", "", "tags");

    project.technologies.forEach(technology => {

        technologies.appendChild(
            createElement("span", technology)
        );

    });

    modalContent.append(
        technologiesHeading,
        technologies
    );

    const links = createElement("div", "", "modal-links");

    if (project.github) {

        links.appendChild(

            createExternalButton(

                "View GitHub Repository",

                project.github,

                "btn btn-primary"

            )

        );

    }

    if (project.live) {

        links.appendChild(

            createExternalButton(

                "Live Demo",

                project.live,

                "btn btn-outline"

            )

        );

    }

    modalContent.appendChild(links);

    projectModal.showModal();

    document.body.style.overflow = "hidden";

    modalClose.focus();

}

document.querySelectorAll("[data-project]").forEach(button => {

    button.addEventListener("click", () => {

        lastProjectButton = button;

        openProject(button.dataset.project);

    });

});

modalClose.addEventListener("click", () => {

    projectModal.close();

});

projectModal.addEventListener("click", event => {

    if (event.target === projectModal) {

        projectModal.close();

    }

});

projectModal.addEventListener("close", () => {

    document.body.style.overflow = "";

    if (lastProjectButton) {

        lastProjectButton.focus();

    }

});


/* ========================================
   CONTACT FORM
   Opens the visitor's email application
======================================== */

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {

        formStatus.textContent = "Please complete all fields.";

        return;

    }

    const emailBody =

        `Hello Deeksha,\n\n` +

        `${message}\n\n` +

        `Regards,\n${name}\n${email}`;

    const mailtoLink =

        "mailto:deekshashettybn@gmail.com" +

        "?subject=" + encodeURIComponent(subject) +

        "&body=" + encodeURIComponent(emailBody);

    formStatus.textContent =

        "Opening your email application. Please send the prepared message from there.";

    window.location.href = mailtoLink;

});


/* ========================================
   PROFILE PHOTO FALLBACK
======================================== */

const profilePhoto = document.querySelector(".profile-photo");

function showPhotoFallback() {

    if (!profilePhoto.isConnected) {

        return;

    }

    const fallback = createElement(
        "div",
        "DS",
        "photo-fallback"
    );

    fallback.setAttribute(
        "aria-label",
        "Deeksha Shetty initials"
    );

    profilePhoto.replaceWith(fallback);

}

profilePhoto.addEventListener(
    "error",
    showPhotoFallback
);

if (profilePhoto.complete && profilePhoto.naturalWidth === 0) {

    showPhotoFallback();

}

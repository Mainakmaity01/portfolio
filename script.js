
/* =========================================
   MAINAK MAITY - PORTFOLIO JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. MOBILE NAVIGATION
    ===================================== */

    const menuBtn = document.getElementById("menu-btn");
    const navLinks = document.querySelector(".nav-links");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {

            navLinks.classList.toggle("active");

            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-xmark");
            }

        });

        document.querySelectorAll(".nav-links a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");

                const icon = menuBtn.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            });

        });

    }


    /* =====================================
       2. DARK / LIGHT MODE
    ===================================== */

    const themeBtn = document.getElementById("theme-btn");
    const body = document.body;

    function updateThemeIcon() {

        if (!themeBtn) return;

        const icon = themeBtn.querySelector("i");

        if (!icon) return;

        if (body.classList.contains("light")) {

            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");

        } else {

            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");

        }

    }

    // Restore saved theme
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {
        body.classList.add("light");
    }

    updateThemeIcon();

    if (themeBtn) {

        themeBtn.addEventListener("click", () => {

            body.classList.toggle("light");

            const currentTheme =
                body.classList.contains("light") ? "light" : "dark";

            localStorage.setItem("portfolio-theme", currentTheme);

            updateThemeIcon();

        });

    }


    /* =====================================
       3. TYPING ANIMATION
    ===================================== */

    const typingElement = document.getElementById("typing");

    if (typingElement) {

        const words = [
            "Java Developer",
            "Backend Developer",
            "Spring Boot Developer",
            "Software Developer"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentWord = words[wordIndex];

            if (deleting) {

                charIndex--;

            } else {

                charIndex++;

            }

            typingElement.textContent =
                currentWord.substring(0, charIndex);

            let delay = deleting ? 55 : 100;

            if (!deleting && charIndex === currentWord.length) {

                deleting = true;
                delay = 1400;

            } else if (deleting && charIndex === 0) {

                deleting = false;

                wordIndex = (wordIndex + 1) % words.length;

                delay = 400;

            }

            setTimeout(typeEffect, delay);

        }

        typeEffect();

    }


    /* =====================================
       4. SCROLL PROGRESS
    ===================================== */

    const progressBar = document.getElementById("progress-bar");

    function updateProgress() {

        if (!progressBar) return;

        const scrollTop = window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress =
            documentHeight > 0
                ? (scrollTop / documentHeight) * 100
                : 0;

        progressBar.style.width = progress + "%";

    }


    /* =====================================
       5. BACK TO TOP
    ===================================== */

    const topBtn = document.getElementById("topBtn");

    function updateTopButton() {

        if (!topBtn) return;

        if (window.scrollY > 400) {

            topBtn.classList.add("show");

        } else {

            topBtn.classList.remove("show");

        }

    }

    if (topBtn) {

        topBtn.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =====================================
       6. ACTIVE NAVIGATION LINK
    ===================================== */

    const sections = document.querySelectorAll("section[id]");
    const navItems = document.querySelectorAll(".nav-links a");

    function updateActiveLink() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {

                currentSection = section.getAttribute("id");

            }

        });

        navItems.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") === "#" + currentSection
            ) {

                link.classList.add("active");

            }

        });

    }


    /* =====================================
       7. SCROLL EVENT
    ===================================== */

    let scrollScheduled = false;

    function handleScroll() {

        if (scrollScheduled) return;

        scrollScheduled = true;

        requestAnimationFrame(() => {

            updateProgress();
            updateTopButton();
            updateActiveLink();

            scrollScheduled = false;

        });

    }

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    handleScroll();


    /* =====================================
       8. SCROLL REVEAL ANIMATION
    ===================================== */

    const revealElements = document.querySelectorAll(
        "#about, #education, #skills, #experience, " +
        "#projects, #github, #certifications, #contact, " +
        ".timeline-item, .skill, .project-card, " +
        ".certificate, .experience-card, .github-profile"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {

            element.classList.add("hidden");

            revealObserver.observe(element);

        });

    }


    /* =====================================
       9. ANIMATED COUNTERS
    ===================================== */

    const counters = document.querySelectorAll(".counter h2");

    if ("IntersectionObserver" in window) {

        const counterObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const counter = entry.target;

                        animateCounter(counter);

                        observer.unobserve(counter);

                    }

                });

            },
            {
                threshold: 0.5
            }
        );

        counters.forEach(counter => {

            counterObserver.observe(counter);

        });

    } else {

        counters.forEach(counter => {
            counter.textContent = counter.dataset.target;
        });

    }

    function animateCounter(element) {

        const target = Number(element.dataset.target);

        if (!Number.isFinite(target)) return;

        const duration = 1800;
        const startTime = performance.now();

        function updateCounter(currentTime) {

            const elapsed = currentTime - startTime;

            const progress = Math.min(elapsed / duration, 1);

            // Smooth animation
            const ease = 1 - Math.pow(1 - progress, 3);

            const value = target * ease;

            element.textContent =
                Number.isInteger(target)
                    ? Math.floor(value)
                    : value.toFixed(2);

            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                element.textContent =
                    Number.isInteger(target)
                        ? target
                        : target.toFixed(2);

            }

        }

        requestAnimationFrame(updateCounter);

    }


    /* =====================================
       10. PROJECT FILTERING
    ===================================== */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const filter = button.dataset.filter;

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            projectCards.forEach(card => {

                const categories =
                    (card.dataset.category || "").split(/\s+/);

                const shouldShow =
                    filter === "all" || categories.includes(filter);

                card.classList.toggle("hide", !shouldShow);

            });

        });

    });


    /* =====================================
       11. PROJECT DETAILS MODAL
    ===================================== */

    const projectModal = document.getElementById("project-modal");
    const modalClose = document.getElementById("modal-close");

    const modalTitle = document.getElementById("modal-title");
    const modalTech = document.getElementById("modal-tech");
    const modalDescription =
        document.getElementById("modal-description");

    const modalFeatures = document.getElementById("modal-features");

    const detailButtons = document.querySelectorAll(".details-btn");

    let previousFocusedElement = null;

    function openProjectModal(button) {

        if (!projectModal) return;

        previousFocusedElement = document.activeElement;

        const title = button.dataset.title || "Project";
        const tech = button.dataset.tech || "Not specified";
        const description =
            button.dataset.description || "No description available.";

        const features =
            (button.dataset.features || "").split("|").filter(Boolean);

        if (modalTitle) modalTitle.textContent = title;
        if (modalTech) modalTech.textContent = tech;

        if (modalDescription) {
            modalDescription.textContent = description;
        }

        if (modalFeatures) {

            modalFeatures.replaceChildren();

            features.forEach(feature => {

                const li = document.createElement("li");

                li.textContent = feature;

                modalFeatures.appendChild(li);

            });

        }

        projectModal.classList.add("active");
        projectModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        if (modalClose) modalClose.focus();

    }

    function closeProjectModal() {

        if (!projectModal) return;

        projectModal.classList.remove("active");
        projectModal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        if (previousFocusedElement) {
            previousFocusedElement.focus();
        }

    }

    detailButtons.forEach(button => {

        button.addEventListener("click", () => {

            openProjectModal(button);

        });

    });

    if (modalClose) {

        modalClose.addEventListener("click", closeProjectModal);

    }

    if (projectModal) {

        projectModal.addEventListener("click", event => {

            if (event.target === projectModal) {

                closeProjectModal();

            }

        });

    }

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            projectModal &&
            projectModal.classList.contains("active")
        ) {

            closeProjectModal();

        }

    });


    /* =====================================
       12. GITHUB REPOSITORY INTEGRATION
    ===================================== */

    const githubRepos = document.getElementById("github-repos");
    const githubError = document.getElementById("github-error");

    const githubUsername = "Mainakmaity01";

    async function loadGitHubRepositories() {

        if (!githubRepos) return;

        const apiURL =
            `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`;

        try {

            const response = await fetch(apiURL);

            if (!response.ok) {

                throw new Error("Unable to load GitHub repositories.");

            }

            const repositories = await response.json();

            githubRepos.replaceChildren();

            if (!repositories.length) {

                githubRepos.textContent =
                    "No public repositories found.";

                return;

            }

            repositories.forEach(repo => {

                const card = document.createElement("div");

                card.className = "github-repo-card";

                const title = document.createElement("h3");

                title.textContent = repo.name;

                const description = document.createElement("p");

                description.textContent =
                    repo.description || "No description available.";

                const meta = document.createElement("div");

                meta.className = "github-repo-meta";

                const language = document.createElement("span");

                language.innerHTML =
                    '<i class="fas fa-code"></i> ' +
                    escapeHTML(repo.language || "Not specified");

                const stars = document.createElement("span");

                stars.innerHTML =
                    '<i class="fas fa-star"></i> ' +
                    Number(repo.stargazers_count);

                const forks = document.createElement("span");

                forks.innerHTML =
                    '<i class="fas fa-code-branch"></i> ' +
                    Number(repo.forks_count);

                meta.append(language, stars, forks);

                const link = document.createElement("a");

                link.href = repo.html_url;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.textContent = "View Repository →";

                card.append(title, description, meta, link);

                githubRepos.appendChild(card);

            });

        } catch (error) {

            console.error("GitHub API Error:", error);

            if (githubError) {

                githubError.textContent =
                    "GitHub repositories could not be loaded. " +
                    "Please visit my GitHub profile.";

            }

            githubRepos.replaceChildren();

        }

    }

    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, character => {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];

        });

    }

    loadGitHubRepositories();


    /* =====================================
       13. CONTACT FORM
    ===================================== */

    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!contactForm.reportValidity()) return;

            const name =
                document.getElementById("contact-name")?.value.trim();

            const email =
                document.getElementById("contact-email")?.value.trim();

            const message =
                document.getElementById("contact-message")?.value.trim();

            if (!name || !email || !message) {

                if (formStatus) {
                    formStatus.textContent =
                        "Please complete all fields.";
                }

                return;

            }

            // Temporary mailto integration.
            // This opens the visitor's default email application.
            const recipient = "mainakmaity01@gmail.com";

            const subject = encodeURIComponent(
                `Portfolio Contact Message from ${name}`
            );

            const bodyText = encodeURIComponent(
                `Name: ${name}\n` +
                `Email: ${email}\n\n` +
                `Message:\n${message}`
            );

            const mailtoURL =
                `mailto:${recipient}?subject=${subject}&body=${bodyText}`;

            if (formStatus) {

                formStatus.textContent =
                    "Opening your email application...";

            }

            window.location.href = mailtoURL;

        });

    }


    /* =====================================
       14. DYNAMIC FOOTER YEAR
    ===================================== */

    const yearElement = document.getElementById("year");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    /* =====================================
       15. CLOSE MOBILE MENU ON ESCAPE
    ===================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && navLinks) {

            navLinks.classList.remove("active");

            const icon = menuBtn?.querySelector("i");

            if (icon) {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            }

        }

    });

});

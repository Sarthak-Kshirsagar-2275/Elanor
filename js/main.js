/**
 * ÉLANOR — Client-side interactivity
 * Handles mobile nav toggle, header scroll state, scroll reveals,
 * product filtering & search, newsletter signup, and contact form feedback.
 */

document.addEventListener("DOMContentLoaded", () => {
    initMobileNav();
    initHeaderScroll();
    initScrollReveal();
    initProductCatalog();
    initNewsletterForms();
    initContactForm();
});

function initMobileNav() {
    const toggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");
    if (!toggle || !navLinks) return;

    toggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            toggle.setAttribute("aria-expanded", "false");
            toggle.textContent = "☰";
        });
    });
}

function initHeaderScroll() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const update = () => {
        header.classList.toggle("scrolled", window.scrollY > 12);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
}

function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
        targets.forEach((el) => el.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
}

function initProductCatalog() {
    const grid = document.getElementById("product-grid");
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll(".product-card"));
    const chips = Array.from(document.querySelectorAll(".filter-chip"));
    const filterLinks = Array.from(document.querySelectorAll("[data-filter-link]"));
    const countEl = document.getElementById("product-count");
    const emptyEl = document.getElementById("empty-state");
    const searchInput = document.querySelector(".search-input");

    const params = new URLSearchParams(window.location.search);
    let activeCategory = (params.get("category") || "all").toLowerCase();
    let searchQuery = (params.get("q") || "").trim().toLowerCase();

    if (searchInput && searchQuery) {
        searchInput.value = params.get("q") || "";
    }

    const applyFilters = () => {
        let visibleCount = 0;

        cards.forEach((card) => {
            const category = (card.dataset.category || "").toLowerCase();
            const haystack = `${card.dataset.name || ""} ${card.textContent || ""}`.toLowerCase();
            const matchesCategory = activeCategory === "all" || category === activeCategory;
            const matchesQuery = !searchQuery || haystack.includes(searchQuery);
            const show = matchesCategory && matchesQuery;

            card.classList.toggle("hidden", !show);
            if (show) visibleCount += 1;
        });

        chips.forEach((chip) => {
            chip.classList.toggle("active", chip.dataset.filter === activeCategory);
        });

        if (countEl) {
            countEl.textContent = `${visibleCount} ${visibleCount === 1 ? "item" : "items"}`;
        }
        if (emptyEl) {
            emptyEl.classList.toggle("visible", visibleCount === 0);
        }
    };

    chips.forEach((chip) => {
        chip.addEventListener("click", () => {
            activeCategory = (chip.dataset.filter || "all").toLowerCase();
            applyFilters();
        });
    });

    filterLinks.forEach((link) => {
        link.addEventListener("click", () => {
            activeCategory = (link.dataset.filterLink || "all").toLowerCase();
            searchQuery = "";
            if (searchInput) searchInput.value = "";
            applyFilters();
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            searchQuery = searchInput.value.trim().toLowerCase();
            applyFilters();
        });
    }

    applyFilters();
}

function initNewsletterForms() {
    const forms = document.querySelectorAll(".newsletter-form");
    forms.forEach((form) => {
        const input = form.querySelector(".newsletter-input");
        const feedback = form.parentElement?.querySelector(".newsletter-feedback");
        if (!input || !feedback) return;

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const email = input.value.trim();

            if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                feedback.style.color = "#FF6B6B";
                feedback.textContent = "Please enter a valid email address.";
                return;
            }

            feedback.style.color = "#7ED957";
            feedback.textContent = "Welcome to Élanor — you're subscribed.";
            form.reset();
        });
    });
}

function initContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("contact-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const email = form.querySelector("#email")?.value.trim() || "";
        const message = form.querySelector("#message")?.value.trim() || "";

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            feedback.className = "form-feedback error";
            feedback.textContent = "Please provide a valid email address.";
            return;
        }

        if (message.length < 5) {
            feedback.className = "form-feedback error";
            feedback.textContent = "Please enter a brief message before sending.";
            return;
        }

        feedback.className = "form-feedback success";
        feedback.textContent = "Thank you — your message has been received by the Élanor team.";
        form.reset();
    });
}

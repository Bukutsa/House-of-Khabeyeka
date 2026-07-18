// =========================================
// HOUSE OF KHABEYEKA - SCRIPT V2
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // ACTIVE NAVIGATION LINK
    // ===============================

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-links a").forEach(link => {
        const href = link.getAttribute("href");

        if (href === currentPage) {
            link.classList.add("active");
        }
    });

    // ===============================
    // HERO FADE IN
    // ===============================

    const heroContent = document.querySelector(".hero-content");

    if (heroContent) {

        heroContent.style.opacity = "0";
        heroContent.style.transform = "translateY(40px)";

        setTimeout(() => {

            heroContent.style.transition = "all .8s ease";
            heroContent.style.opacity = "1";
            heroContent.style.transform = "translateY(0)";

        }, 200);

    }

    // ===============================
    // WISHLIST BUTTONS
    // ===============================

    document.querySelectorAll(".wishlist").forEach(button => {

        button.addEventListener("click", () => {

            button.classList.toggle("active");

            const icon = button.querySelector("i");

            if (icon.classList.contains("fa-regular")) {

                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");

            } else {

                icon.classList.remove("fa-solid");
                icon.classList.add("fa-regular");

            }

        });

    });

    // ===============================
    // SEARCH ARTWORKS
    // ===============================

    const searchInput = document.getElementById("searchInput");

    if (searchInput) {

        searchInput.addEventListener("keyup", function () {

            const searchValue = this.value.toLowerCase();

            document.querySelectorAll(".art-card").forEach(card => {

                const text = card.innerText.toLowerCase();

                if (text.includes(searchValue)) {

                    card.style.display = "";

                } else {

                    card.style.display = "none";

                }

            });

        });

    }

    // ===============================
    // NEWSLETTER
    // ===============================

    const newsletterForm = document.getElementById("newsletterForm");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", function (e) {

            e.preventDefault();

            alert("🎉 Thank you for subscribing to House of Khabeyeka!");

            newsletterForm.reset();

        });

    }

    // ===============================
    // LOAD MORE
    // ===============================

    const loadMoreBtn = document.getElementById("loadMoreBtn");

    if (loadMoreBtn) {

        loadMoreBtn.addEventListener("click", () => {

            loadMoreBtn.textContent = "More artworks coming soon...";
            loadMoreBtn.disabled = true;

        });

    }

    // ===============================
    // SCROLL ANIMATIONS
    // ===============================

    const animatedElements = document.querySelectorAll(
        ".artist-card, .art-card, .artwork-card"
    );

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    }, {
        threshold: 0.2
    });

    animatedElements.forEach(element => {

        element.style.opacity = "0";
        element.style.transform = "translateY(40px)";
        element.style.transition = ".7s ease";

        observer.observe(element);

    });

    // ===============================
    // SMOOTH SCROLL
    // ===============================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                e.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });

});
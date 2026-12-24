
// ========================================
// CLOUDHOST - STATIC WEBSITE HOSTING
// COMPLETE JAVASCRIPT
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("CLOUDHOST JS WORKING SUCCESSFULLY!");


    // 1. ACTIVE NAVIGATION

    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".nav-links a").forEach(function (link) {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }

    });


    // 2. SMOOTH SCROLL

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {

        anchor.addEventListener("click", function (event) {

            const target = document.querySelector(
                anchor.getAttribute("href")
            );

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });


    // 3. SCROLL TO TOP BUTTON

    const topButton = document.createElement("button");

    topButton.innerHTML = "↑";
    topButton.className = "scroll-top";
    topButton.type = "button";
    topButton.setAttribute("aria-label", "Scroll to top");

    document.body.appendChild(topButton);

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {

            topButton.classList.add("show");

        } else {

            topButton.classList.remove("show");

        }

    });

    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // 4. FOOTER CURRENT YEAR

    const copyright = document.querySelector(".copyright p");

    if (copyright) {

        copyright.textContent =
            "© " + new Date().getFullYear() +
            " CloudHost. All Rights Reserved.";

    }


    // 5. FEATURE CARD ANIMATION

    const cards = document.querySelectorAll(
        ".feature-card, .step-card"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.15
        });

        cards.forEach(function (card) {

            observer.observe(card);

        });

    } else {

        cards.forEach(function (card) {

            card.classList.add("visible");

        });

    }


    // 6. CONTACT FORM

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();

            const email = document.getElementById("email").value.trim();

            const message = document.getElementById("message").value.trim();

            const formMessage = document.getElementById("formMessage");


            // CHECK EMPTY FIELDS

            if (name === "" || email === "" || message === "") {

                formMessage.textContent = "Please fill all the fields.";

                formMessage.style.color = "#DC2626";

                return;

            }


            // SUCCESS MESSAGE

            formMessage.textContent =
                "Thank you, " + name +
                "! Your message has been received.";

            formMessage.style.color = "#16A34A";


            // CLEAR FORM

            contactForm.reset();

        });

    }


    // 7. WEBSITE LOADED MESSAGE

    console.log("CloudHost Website Loaded Successfully!");

});

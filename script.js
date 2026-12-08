document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Navigation Menu Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            mainNav.classList.toggle("nav-open");
            if (mainNav.classList.contains("nav-open")) {
                menuToggle.textContent = "Close";
            } else {
                menuToggle.textContent = "Menu";
            }
        });
    }

    // 2. Dark / Light Mode Toggle
    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");
            if (document.body.classList.contains("dark-mode")) {
                themeToggle.textContent = "Light Mode";
            } else {
                themeToggle.textContent = "Dark Mode";
            }
        });
    }

    // 3. Home Page Gallery Image Slideshow (Uses Modular Arithmetic)
    const slides = document.querySelectorAll(".slide-item");
    const prevBtn = document.getElementById("prev-slide");
    const nextBtn = document.getElementById("next-slide");
    const slideCounter = document.getElementById("slide-counter");
    let currentSlideIndex = 0;

    function showSlide(index) {
        if (slides.length === 0) {
            return;
        }
        for (let i = 0; i < slides.length; i++) {
            slides[i].classList.remove("active-slide");
        }
        currentSlideIndex = (index + slides.length) % slides.length;
        slides[currentSlideIndex].classList.add("active-slide");
        if (slideCounter) {
            slideCounter.textContent = (currentSlideIndex + 1) + " / " + slides.length;
        }
    }

    if (slides.length > 0 && prevBtn && nextBtn) {
        prevBtn.addEventListener("click", function () {
            showSlide(currentSlideIndex - 1);
        });

        nextBtn.addEventListener("click", function () {
            showSlide(currentSlideIndex + 1);
        });

        setInterval(function () {
            showSlide(currentSlideIndex + 1);
        }, 5000);
    }

    // 4. Customer Stories Slideshow
    const reviewSlides = document.querySelectorAll(".review-slide");
    const prevReviewBtn = document.getElementById("prev-review");
    const nextReviewBtn = document.getElementById("next-review");
    let currentReviewIndex = 0;

    function showReview(index) {
        if (reviewSlides.length === 0) {
            return;
        }
        for (let i = 0; i < reviewSlides.length; i++) {
            reviewSlides[i].classList.remove("active-review");
        }
        currentReviewIndex = (index + reviewSlides.length) % reviewSlides.length;
        reviewSlides[currentReviewIndex].classList.add("active-review");
    }

    if (reviewSlides.length > 0 && prevReviewBtn && nextReviewBtn) {
        prevReviewBtn.addEventListener("click", function () {
            showReview(currentReviewIndex - 1);
        });

        nextReviewBtn.addEventListener("click", function () {
            showReview(currentReviewIndex + 1);
        });

        setInterval(function () {
            showReview(currentReviewIndex + 1);
        }, 5000);
    }

    // 5. Products Page Category Filter
    const filterButtons = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card");

    if (filterButtons.length > 0 && productCards.length > 0) {
        for (let i = 0; i < filterButtons.length; i++) {
            filterButtons[i].addEventListener("click", function (e) {
                const selectedCategory = e.currentTarget.getAttribute("data-category");

                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active-filter");
                }
                e.currentTarget.classList.add("active-filter");

                for (let k = 0; k < productCards.length; k++) {
                    const cardCategory = productCards[k].getAttribute("data-category");
                    if (selectedCategory === "all" || cardCategory === selectedCategory) {
                        productCards[k].classList.remove("hidden-card");
                    } else {
                        productCards[k].classList.add("hidden-card");
                    }
                }
            });
        }
    }

    // 6. Contact Form Validation & Confirmation Message
    const contactForm = document.getElementById("contact-form");
    const formFeedback = document.getElementById("form-feedback");

    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", function () {
            const nameInput = document.getElementById("customer-name");
            const phoneInput = document.getElementById("customer-phone");
            const cleanName = nameInput.value.trim();
            const cleanPhone = phoneInput.value.trim();

            if (cleanName.length < 2 || cleanPhone.length < 10) {
                formFeedback.textContent = "Please enter a valid name and 10-digit phone number.";
            } else {
                formFeedback.textContent = "Thank you, " + cleanName + "! Opening your email app to send your inquiry.";
            }
        });
    }
});

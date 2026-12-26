
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. MOBILE NAVIGATION MENU
    // ==========================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {
            navigation.classList.toggle("active");

            const isExpanded =
                navigation.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isExpanded);
        });

        // Close menu after clicking a navigation link
        navigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navigation.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }


    // ==========================================
    // 2. PRODUCT CATEGORY FILTERS
    // ==========================================

    const filterButtons = document.querySelectorAll("[data-filter]");
    const productCards = document.querySelectorAll("[data-category]");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            // Update active filter button
            filterButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            // Filter product cards
            productCards.forEach(function (card) {

                const cardCategory = card.dataset.category;

                if (
                    selectedCategory === "all" ||
                    selectedCategory === cardCategory
                ) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }

            });

        });

    });

    // ==========================================
    // 3. BINGAMED WHATSAPP CONFIGURATION
    // ==========================================

    const businessWhatsAppNumber = "966504991645";


    // ==========================================
    // 4. CONTACT FORM / SEND ENQUIRY BUTTON
    // ==========================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            // Get values using HTML IDs
            const name = document.getElementById("customerName").value.trim();
            const email = document.getElementById("customerEmail").value.trim();
            const phone = document.getElementById("customerPhone").value.trim();
            const enquiryType = document.getElementById("customerSubject").value;
            const message = document.getElementById("customerMessage").value.trim();

            if (!name || !email || !phone || !enquiryType || !message) {
                alert("Please complete all required fields.");
                return;
            }

            const whatsappMessage =
`Hello BINGAMED Trading Co.!

NEW WEBSITE ENQUIRY

Customer Name: ${name}
Email: ${email}
Phone: ${phone}
Enquiry Type: ${enquiryType}

Message:
${message}

Sent through BINGAMED Website.`;

            const whatsappURL =
                `https://wa.me/${businessWhatsAppNumber}?text=${encodeURIComponent(whatsappMessage)}`;

            // Open WhatsApp in a new tab
            window.open(whatsappURL, "_blank", "noopener,noreferrer");

        });
    }
    // ==========================================
    // 5. AUTOMATIC COPYRIGHT YEAR
    // ==========================================

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // ==========================================
    // 6. SMOOTH SCROLL NAVIGATION
    // ==========================================

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });

});

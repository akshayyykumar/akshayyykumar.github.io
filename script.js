
// =========================================================
// MOBILE NAVIGATION
// =========================================================

// Select the hamburger menu button
const menuToggle = document.querySelector(".menu-toggle");

// Select the navigation links container
const navLinks = document.querySelector(".nav-links");


// Check that both elements exist before adding events
if (menuToggle && navLinks) {

    // Open/close the mobile menu
    menuToggle.addEventListener("click", () => {

        // Toggle the "active" class
        // CSS uses this class to display the menu
        navLinks.classList.toggle("active");

    });


    // Close the mobile menu after clicking a navigation link
    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

        });

    });

}



// =========================================================
// SCROLL REVEAL ANIMATION
// =========================================================

// Select all sections/elements that should animate
const revealElements =
    document.querySelectorAll(".reveal");


// Create an IntersectionObserver
// This detects when an element enters the visible screen
const revealObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                // If the element is visible
                if (entry.isIntersecting) {

                    // Add the "show" class
                    // CSS handles the animation
                    entry.target.classList.add("show");

                    // Stop watching this element
                    // because it only needs to animate once
                    revealObserver.unobserve(entry.target);

                }

            });

        },

        {
            // Animation starts when 15% of the element is visible
            threshold: 0.15
        }

    );


// Start observing every reveal element
revealElements.forEach(element => {

    revealObserver.observe(element);

});



// =========================================================
// ACTIVE NAVIGATION LINK
// =========================================================

// Select all sections with IDs
const sections =
    document.querySelectorAll("section[id]");


// Select navigation links
const navigationLinks =
    document.querySelectorAll(".nav-links a");


// Detect which section is currently visible
window.addEventListener("scroll", () => {

    let currentSection = "";


    sections.forEach(section => {

        // Get the vertical position of the section
        const sectionTop =
            section.offsetTop;

        // Check if the user has reached this section
        if (window.scrollY >= sectionTop - 200) {

            currentSection =
                section.getAttribute("id");

        }

    });


    // Update active navigation link
    navigationLinks.forEach(link => {

        // Remove active state
        link.classList.remove("active");


        // Add active state to current section
        if (
            link.getAttribute("href") ===
            `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

});



// =========================================================
// CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
// =========================================================

document.addEventListener("click", (event) => {

    // Do nothing if mobile menu isn't open
    if (
        !navLinks ||
        !menuToggle ||
        !navLinks.classList.contains("active")
    ) {
        return;
    }


    // Check whether click happened inside menu
    const clickedInsideMenu =
        navLinks.contains(event.target);


    // Check whether click happened on hamburger
    const clickedMenuButton =
        menuToggle.contains(event.target);


    // If click happened outside both
    // close the mobile navigation
    if (
        !clickedInsideMenu &&
        !clickedMenuButton
    ) {

        navLinks.classList.remove("active");

    }

});
/* =====================================================
   PROJECT DETAILS MODALS
   ===================================================== */

// Select all project detail buttons
const projectDetailsButtons =
    document.querySelectorAll(".project-details-btn");

// Select all project modals
const projectModals =
    document.querySelectorAll(".project-modal");


// Open the correct modal when a button is clicked
projectDetailsButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // Read the modal ID from the button
        const modalId =
            button.getAttribute("data-modal");

        // Find that modal
        const modal =
            document.getElementById(modalId);

        // Stop if the modal cannot be found
        if (!modal) return;

        // Show the modal
        modal.classList.add("active");

        // Update accessibility state
        modal.setAttribute("aria-hidden", "false");

        // Prevent background scrolling
        document.body.style.overflow = "hidden";

    });

});


// Close buttons
projectModals.forEach((modal) => {

    const closeButton =
        modal.querySelector(".modal-close");


    closeButton.addEventListener("click", () => {

        closeProjectModal(modal);

    });


    // Close when clicking outside the modal box
    modal.addEventListener("click", (event) => {

        if (event.target === modal) {

            closeProjectModal(modal);

        }

    });

});


// Close modal with Escape key
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        projectModals.forEach((modal) => {

            if (modal.classList.contains("active")) {

                closeProjectModal(modal);

            }

        });

    }

});


// Function to close a modal
function closeProjectModal(modal) {

    modal.classList.remove("active");

    modal.setAttribute("aria-hidden", "true");

    // Allow the page to scroll again
    document.body.style.overflow = "";

}


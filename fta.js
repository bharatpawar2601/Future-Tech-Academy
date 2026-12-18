// Select the hamburger button and navigation links
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

// Open or close the mobile navigation menu
hamburger.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    hamburger.textContent = isOpen ? "✕" : "☰";
    hamburger.setAttribute("aria-expanded", isOpen);
    hamburger.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

// Close the menu after a navigation link is selected
const navItems = navLinks.querySelectorAll("a");
navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("active");
        hamburger.textContent = "☰";
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Open navigation menu");
    });
});

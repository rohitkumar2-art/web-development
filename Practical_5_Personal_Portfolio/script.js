// Practical 5: Personal Portfolio

// 1. "Say Hello" button shows a message based on the time of day
const greetBtn = document.getElementById("greetBtn");
const greeting = document.getElementById("greeting");

greetBtn.addEventListener("click", function () {
    const hour = new Date().getHours();
    let wish = "Good evening";
    if (hour < 12) {
        wish = "Good morning";
    } else if (hour < 17) {
        wish = "Good afternoon";
    }
    greeting.textContent = wish + "! Thanks for visiting my portfolio.";
});

// 2. Open and close the menu on mobile and tablet
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function setMenu(isOpen) {
    navLinks.classList.toggle("open", isOpen);
    menuBtn.setAttribute("aria-expanded", isOpen);
}
menuBtn.addEventListener("click", function () {
    setMenu(!navLinks.classList.contains("open"));
});
// Close the menu after a link is clicked
navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        setMenu(false);
    });
});

// 3. Fade in each section when it scrolls into view
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.remove("hidden");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".reveal").forEach(function (section) {
        section.classList.add("hidden");
        observer.observe(section);
    });
}

// 4. Current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

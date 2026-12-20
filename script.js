
// Smooth scrolling for navigation links
document.querySelectorAll('.navbar a').forEach(function (link) {
    link.addEventListener('click', function (event) {
        const targetId = this.getAttribute('href');

        if (targetId && targetId.startsWith('#')) {
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Welcome message in browser console
console.log("Welcome to Daiva Krupa Kumari's Portfolio!");

// Current year in footer
const footer = document.querySelector('footer');

if (footer) {
    footer.innerHTML = `&copy; ${new Date().getFullYear()} Daiva Krupa Kumari. All Rights Reserved.`;
}

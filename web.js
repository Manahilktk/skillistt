// Hero Button hover
const heroBtn = document.getElementById("heroBtn");
heroBtn.addEventListener("mouseenter", () => heroBtn.style.transform = "scale(1.1)");
heroBtn.addEventListener("mouseleave", () => heroBtn.style.transform = "scale(1)");

// Animate Service Cards on scroll
const serviceCards = document.querySelectorAll(".service-card");
function checkCards() {
    const triggerBottom = window.innerHeight * 0.85;
    serviceCards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        if(cardTop < triggerBottom){
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
}
window.addEventListener("scroll", checkCards);
window.addEventListener("load", checkCards);

// Floating shapes movement (optional dynamic float)
const shapes = document.querySelectorAll(".floating-shape");
shapes.forEach((shape, index) => {
    let speed = 0.5 + Math.random();
    let angle = Math.random() * 360;
    function animateShape(){
        angle += speed;
        const x = 50 * Math.sin(angle/20);
        const y = 30 * Math.cos(angle/20);
        shape.style.transform = `translate(${x}px, ${y}px)`;
        requestAnimationFrame(animateShape);
    }
    animateShape();
});

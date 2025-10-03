// Scroll-in animation for cards
const cards = document.querySelectorAll(".card");
function animateCards() {
    const trigger = window.innerHeight * 0.85;
    cards.forEach(card=>{
        const top = card.getBoundingClientRect().top;
        if(top < trigger){
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
}
window.addEventListener("scroll", animateCards);
window.addEventListener("load", animateCards);

// Form submission logic
const form = document.getElementById("graphicsForm");
const thanks = document.getElementById("graphicsThanks");

form.addEventListener("submit", function(e){
    e.preventDefault();
    form.style.display = "none";
    thanks.classList.remove("hidden");
});

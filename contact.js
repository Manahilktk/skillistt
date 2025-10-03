// Scroll animation for form & info
const contactFormDiv = document.querySelector(".contact-form");
const contactInfoDiv = document.querySelector(".contact-info");

function scrollAnimation() {
    const trigger = window.innerHeight * 0.85;
    [contactFormDiv, contactInfoDiv].forEach(div => {
        const top = div.getBoundingClientRect().top;
        if(top < trigger){
            div.style.opacity = "1";
            div.style.transform = "translateY(0)";
        }
    });
}
window.addEventListener("scroll", scrollAnimation);
window.addEventListener("load", scrollAnimation);

// Form submission logic
const form = document.getElementById("contactForm");
const thanks = document.getElementById("contactThanks");

form.addEventListener("submit", function(e){
    e.preventDefault();

    // Show thank you message
    form.style.display = "none";
    thanks.classList.remove("hidden");

    // Optional: Frontend simulation of sending email alerts
    const teamEmails = ["yaramkhazmi5@gmail.com","manahilirshad221@gmail.com"];
    const formData = {
        name: form.name.value,
        email: form.email.value,
        number: form.number.value,
        subject: form.subject.value,
        message: form.message.value
    };
    console.log("Form submitted. Sending notification to team emails:", teamEmails);
    console.log(formData);

    // You can later replace this with actual backend mail API integration
});

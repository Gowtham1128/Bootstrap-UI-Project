// Bootstrap UI Project - script.js

// Display welcome message when page loads
window.addEventListener("load", function () {
    console.log("Bootstrap UI Project Loaded Successfully!");
});

// Contact Form Validation
const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function (e) {

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");

        if (
            name.value.trim() === "" ||
            email.value.trim() === "" ||
            message.value.trim() === ""
        ) {
            e.preventDefault();
            alert("Please fill in all required fields.");
        } else {
            alert("Thank you! Your message has been submitted successfully.");
        }
    });
}

// Back to Top Button
const topButton = document.getElementById("topBtn");

window.onscroll = function () {
    if (topButton) {
        if (document.documentElement.scrollTop > 200) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }
    }
};

if (topButton) {
    topButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
// 1. Display a welcome message
window.addEventListener("load", function () {
    console.log("Welcome to Amastarex Portfolio!");
});


// 2. Make the View My Projects button work
const projectButton = document.querySelector("#home button");

projectButton.addEventListener("click", function () {
    document.querySelector("#projects").scrollIntoView({
        behavior: "smooth"
    });
});


// 3. Display the current year in the footer
const year = new Date().getFullYear();

document.querySelector("footer p").textContent =
    "© " + year + " Amastarex. All rights reserved.";
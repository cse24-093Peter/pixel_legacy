// Pixel Legacy JavaScript
// This file adds simple interactive behaviour to the website.

document.addEventListener("DOMContentLoaded", function () {

    // Automatically update the footer year
    var yearElement = document.getElementById("year");

    if (yearElement) {
        var currentYear = new Date().getFullYear();
        yearElement.textContent = currentYear;
    }

    // Highlight the current page in the navigation menu
    var currentPage = window.location.pathname.split("/").pop();

    if (currentPage === "") {
        currentPage = "index.html";
    }

    var navLinks = document.querySelectorAll("#navlist a");

    for (var i = 0; i < navLinks.length; i++) {
        var linkPage = navLinks[i].getAttribute("href");

        if (linkPage === currentPage) {
            navLinks[i].className = "active";
        }
    }

    // Give feedback when the visitor submits the feedback form
    var feedbackForm = document.getElementById("feedback-form");

    if (feedbackForm) {
        feedbackForm.addEventListener("submit", function () {
            alert("Thank you for your feedback. Your response helps improve Pixel Legacy.");
        });
    }

});
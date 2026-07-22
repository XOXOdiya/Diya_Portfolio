/*
   PORTFOLIO WEBSITE JAVASCRIPT
   Handles animations, navigation behaviour and interactions
*/

/* Skill counter animation */
const skillNumbers = document.querySelectorAll(".skill-number");

let skillsAnimated = false;

function animateSkills() {
    skillNumbers.forEach(function (number) {
        const target = Number(number.getAttribute("data-target"));
        let count = 0;

        const counter = setInterval(function () {
            if (count < target) {
                count++;
                number.textContent = count;
            } else {
                clearInterval(counter);
            }
        }, 20);
    });
}

const skillsSection = document.getElementById("skills");

window.addEventListener("scroll", function () {
    const sectionPosition = skillsSection.getBoundingClientRect().top;
    const screenPosition = window.innerHeight - 150;

    if (sectionPosition < screenPosition && skillsAnimated === false) {
        animateSkills();
        skillsAnimated = true;
    }
});
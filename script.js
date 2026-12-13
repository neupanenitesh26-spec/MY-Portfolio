
console.log("Welcome to Nitesh Portfolio!");

// ===== DARK / LIGHT MODE =====
const themeButton = document.getElementById("theme-toggle");

if (themeButton) {
    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("light");

        if (document.body.classList.contains("light")) {
            themeButton.textContent = "☀️ Dark Mode";
        } else {
            themeButton.textContent = "🌙 Light Mode";
        }
    });
}

// ===== CONTACT FORM VALIDATION =====
const form = document.getElementById("contact-form");

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Clear previous errors
        document.querySelectorAll(".input-group small").forEach(error => {
            error.textContent = "";
        });

        const successMessage = document.getElementById("success-message");

        if (successMessage) {
            successMessage.textContent = "";
        }

        let valid = true;

        if (name === "") {
            document.getElementById("name-error").textContent =
                "Please enter your name.";
            valid = false;
        }

        if (!emailPattern.test(email)) {
            document.getElementById("email-error").textContent =
                "Please enter a valid email.";
            valid = false;
        }

        if (subject === "") {
            document.getElementById("subject-error").textContent =
                "Please enter a subject.";
            valid = false;
        }

        if (message.length < 10) {
            document.getElementById("message-error").textContent =
                "Message must be at least 10 characters.";
            valid = false;
        }

        if (valid) {
            if (successMessage) {
                successMessage.textContent =
                    "Your form is valid! Thank you.";
            }

            form.reset();
        }
    });
}
// ===== TYPING EFFECT =====
const typingText = document.getElementById("typing-text");

if (typingText) {
    const words = [
        "Web Designer",
        "Frontend Developer",
        "Creative Learner"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];

        typingText.textContent = currentWord.substring(0, charIndex);

        if (!deleting) {
            charIndex++;

            if (charIndex > currentWord.length) {
                deleting = true;
                setTimeout(typeEffect, 1200);
                return;
            }
        } else {
            charIndex--;

            if (charIndex < 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                charIndex = 0;
            }
        }

        setTimeout(typeEffect, deleting ? 50 : 100);
    }

    typeEffect();
}

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll(
    "#about, #skills, #projects, #contact, .card, .project-card"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => observer.observe(element));
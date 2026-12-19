// 1. FORM VALIDATION

const form = document.getElementById("registrationForm");

const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");

const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const passwordError = document.getElementById("passwordError");
const passwordStrength =
    document.getElementById("passwordStrength");

const formMessage = document.getElementById("formMessage");

function isStrongPassword(value) {
    return (
        value.length >= 8 &&
        /[A-Z]/.test(value) &&
        /[a-z]/.test(value) &&
        /[0-9]/.test(value) &&
        /[^A-Za-z0-9]/.test(value)
    );
}

// Live Password Strength
password.addEventListener("input", function () {

    const value = password.value;

    if (value.length === 0) {
        passwordStrength.textContent = "";
    } else if (isStrongPassword(value)) {
        passwordStrength.textContent =
            "Password Strength: Strong";
        passwordStrength.style.color = "green";
    } else if (value.length >= 8) {
        passwordStrength.textContent =
            "Password Strength: Medium";
        passwordStrength.style.color = "orange";
    } else {
        passwordStrength.textContent =
            "Password Strength: Weak";
        passwordStrength.style.color = "red";
    }

});

form.addEventListener("submit", function (event) {

    event.preventDefault();

    emailError.textContent = "";
    phoneError.textContent = "";
    passwordError.textContent = "";
    formMessage.textContent = "";

    let isValid = true;

    // Email Validation
    if (!email.value.trim() || !email.validity.valid) {
        emailError.textContent =
            "Please enter a valid email address.";
        isValid = false;
    }

    // Indian 10-digit mobile number validation
    if (!/^[6-9][0-9]{9}$/.test(phone.value.trim())) {
        phoneError.textContent =
            "Enter a valid 10-digit mobile number.";
        isValid = false;
    }

    // Password Validation
    if (!isStrongPassword(password.value)) {
        passwordError.textContent =
            "Use 8+ characters with uppercase, lowercase, number and symbol.";
        isValid = false;
    }

    if (isValid) {
        formMessage.textContent =
            "Registration validated successfully!";
        formMessage.style.color = "green";

        form.reset();
        passwordStrength.textContent = "";
    }

});


// 2. DARK MODE WITH LOCAL STORAGE

const darkModeBtn =
    document.getElementById("darkModeBtn");

function updateThemeButton() {
    const dark = document.body.classList.contains("dark-mode");

    darkModeBtn.textContent =
        dark ? "Disable Dark Mode" : "Enable Dark Mode";

    darkModeBtn.setAttribute("aria-pressed", String(dark));
}

// Restore saved theme
try {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }
} catch (error) {
    console.warn("Local storage unavailable.", error);
}

updateThemeButton();

darkModeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const dark = document.body.classList.contains("dark-mode");

    try {
        localStorage.setItem(
            "theme",
            dark ? "dark" : "light"
        );
    } catch (error) {
        console.warn("Theme could not be saved.", error);
    }

    updateThemeButton();

});


// 3. DYNAMIC EVENT LIST

// Sample events for assignment demonstration
const events = [
    {
        title: "Web Development Workshop",
        date: "2027-01-10",
        place: "Online"
    },
    {
        title: "JavaScript Coding Challenge",
        date: "2027-01-15",
        place: "Computer Lab"
    },
    {
        title: "CSS Design Competition",
        date: "2027-01-20",
        place: "College Campus"
    }
];

const eventList = document.getElementById("eventList");

events.forEach(function (event) {

    const card = document.createElement("article");
    card.className = "event-card";

    const heading = document.createElement("h3");
    heading.textContent = event.title;

    const date = document.createElement("p");
    date.textContent = "Date: " + event.date;

    const place = document.createElement("p");
    place.textContent = "Location: " + event.place;

    card.appendChild(heading);
    card.appendChild(date);
    card.appendChild(place);

    eventList.appendChild(card);

});
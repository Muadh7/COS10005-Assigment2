// Recommendation form logic

const recommendForm = document.getElementById("recommendForm");
const recommendResult = document.getElementById("recommendResult");

if (recommendForm) {

    recommendForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const diet = document.getElementById("diet").value;
        const budget = document.getElementById("budget").value;
        const purpose = document.getElementById("purpose").value;

        // Validation
        if (diet === "" || budget === "" || purpose === "") {

            recommendResult.innerHTML = `
                <h2>Please complete all fields.</h2>
                <p class="error-message">
                    All three selections are required.
                </p>
            `;

            return;
        }

        let restaurantName = "";
        let reason = "";

        // Recommendation logic
        if (diet === "vegan") {

            restaurantName = "Green Table";

            reason =
                "Green Table is recommended because it focuses on vegan and plant-based meals.";

        } else if (diet === "halal" && budget === "medium") {

            restaurantName = "Spice Garden";

            reason =
                "Spice Garden is recommended because it suits halal-friendly dining and medium budgets.";

        } else if (purpose === "business" || budget === "high") {

            restaurantName = "Amber Room";

            reason =
                "Amber Room is recommended because it offers a premium atmosphere suitable for business or formal dining.";

        } else if (purpose === "date") {

            restaurantName = "Sakura House";

            reason =
                "Sakura House is recommended because it provides a calm setting suitable for relaxed date nights.";

        } else if (budget === "low") {

            restaurantName = "La Piazza";

            reason =
                "La Piazza is recommended because it offers good value and a friendly casual dining experience.";

        } else {

            restaurantName = "Ocean Grill";

            reason =
                "Ocean Grill is recommended as a balanced option for guests who enjoy polished dining and fresh seafood.";
        }

        // Display recommendation
        recommendResult.innerHTML = `
            <h2>Recommended Restaurant: ${restaurantName}</h2>

            <p>${reason}</p>

            <a href="reservation.html?restaurant=${encodeURIComponent(restaurantName)}"
               class="btn primary-btn">
               Reserve ${restaurantName}
            </a>
        `;
    });
}
// Registration form validation
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let isValid = true;

        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const gender = document.querySelector('input[name="gender"]:checked');
        const dietary = document.getElementById("dietary").value;
        const country = document.getElementById("country").value;

        document.querySelectorAll(".error-message").forEach(function (error) {
            error.textContent = "";
        });

        if (!/^[A-Za-z0-9_]{5,}$/.test(username)) {
            document.getElementById("usernameError").textContent =
                "Username must be at least 5 characters and use only letters, numbers, or underscores.";
            isValid = false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            document.getElementById("emailError").textContent =
                "Please enter a valid email address.";
            isValid = false;
        }

        if (!/^\d{8,15}$/.test(phone)) {
            document.getElementById("phoneError").textContent =
                "Phone number must contain 8 to 15 digits only.";
            isValid = false;
        }

        if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{10,}$/.test(password)) {
            document.getElementById("passwordError").textContent =
                "Password must be at least 10 characters and include uppercase, lowercase, number, and special character.";
            isValid = false;
        }

        if (confirmPassword !== password || confirmPassword === "") {
            document.getElementById("confirmPasswordError").textContent =
                "Confirm password must match the password.";
            isValid = false;
        }

        if (!gender) {
            document.getElementById("genderError").textContent =
                "Please select your gender.";
            isValid = false;
        }

        if (dietary === "") {
            document.getElementById("dietaryError").textContent =
                "Please select a dietary preference.";
            isValid = false;
        }

        if (country === "") {
            document.getElementById("countryError").textContent =
                "Please select your country or region.";
            isValid = false;
        }

        if (isValid) {
            document.getElementById("registerSuccess").classList.remove("hidden");
            registerForm.reset();
        }
    });
}
// Reservation form logic
const reservationForm = document.getElementById("reservationForm");

if (reservationForm) {

    const restaurantSelect = document.getElementById("restaurantSelect");
    const depositAmount = document.getElementById("depositAmount");
    const depositMethod = document.getElementById("depositMethod");
    const voucherBox = document.getElementById("voucherBox");
    const cardBox = document.getElementById("cardBox");
    const billingEmail = document.getElementById("billingEmail");
    const sameEmail = document.getElementById("sameEmail");

    // URL restaurant autofill
    const params = new URLSearchParams(window.location.search);
    const restaurantParam = params.get("restaurant");

    if (restaurantParam) {
        restaurantSelect.value = restaurantParam;
    }

    // Deposit amount auto fill
    function updateDeposit() {

        const restaurant = restaurantSelect.value;

        let amount = "";

        if (restaurant === "La Piazza") {
            amount = "$20";
        }
        else if (restaurant === "Sakura House") {
            amount = "$15";
        }
        else if (restaurant === "Spice Garden") {
            amount = "$18";
        }
        else if (restaurant === "Green Table") {
            amount = "$12";
        }
        else if (restaurant === "Ocean Grill") {
            amount = "$25";
        }
        else if (restaurant === "Amber Room") {
            amount = "$30";
        }

        depositAmount.value = amount;
    }

    restaurantSelect.addEventListener("change", updateDeposit);

    updateDeposit();

    // Deposit method display
    depositMethod.addEventListener("change", function () {

        voucherBox.classList.add("hidden");
        cardBox.classList.add("hidden");

        if (depositMethod.value === "voucher") {
            voucherBox.classList.remove("hidden");
        }

        if (depositMethod.value === "online") {
            cardBox.classList.remove("hidden");
        }
    });

    // Same email checkbox
    sameEmail.addEventListener("change", function () {

        const reservationEmail =
            document.getElementById("reservationEmail").value;

        if (sameEmail.checked) {
            billingEmail.value = reservationEmail;
        }
        else {
            billingEmail.value = "";
        }
    });

    // Reservation validation
    reservationForm.addEventListener("submit", function (event) {

        let isValid = true;

        document.querySelectorAll(".error-message").forEach(function (error) {
            error.textContent = "";
        });

        const fullName =
            document.getElementById("fullName").value.trim();

        const reservationEmail =
            document.getElementById("reservationEmail").value.trim();

        const reservationPhone =
            document.getElementById("reservationPhone").value.trim();

        const reservationDate =
            document.getElementById("reservationDate").value;

        const reservationTime =
            document.getElementById("reservationTime").value;

        const people =
            document.getElementById("people").value;

        const depositMethodValue =
            depositMethod.value;

        const cardNumber =
            document.getElementById("cardNumber").value.trim();

        // Name validation
        if (fullName === "") {
            document.getElementById("fullNameError").textContent =
                "Please enter your full name.";
            isValid = false;
        }

        // Email validation
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reservationEmail)) {
            document.getElementById("reservationEmailError").textContent =
                "Please enter a valid email address.";
            isValid = false;
        }

        // Phone validation
        if (!/^\d{8,15}$/.test(reservationPhone)) {
            document.getElementById("reservationPhoneError").textContent =
                "Phone number must contain 8 to 15 digits.";
            isValid = false;
        }

        // Restaurant validation
        if (restaurantSelect.value === "") {
            document.getElementById("restaurantSelectError").textContent =
                "Please select a restaurant.";
            isValid = false;
        }

        // Date validation
        if (reservationDate === "") {
            document.getElementById("reservationDateError").textContent =
                "Please select a reservation date.";
            isValid = false;
        }

        // Time validation
        if (reservationTime === "") {
            document.getElementById("reservationTimeError").textContent =
                "Please select a reservation time.";
            isValid = false;
        }

        // People validation
        if (people < 1) {
            document.getElementById("peopleError").textContent =
                "At least one guest is required.";
            isValid = false;
        }

        // Deposit method validation
        if (depositMethodValue === "") {
            document.getElementById("depositMethodError").textContent =
                "Please choose a deposit method.";
            isValid = false;
        }

        // Credit card validation
        if (depositMethodValue === "online") {

            const visaMaster =
                /^\d{16}$/;

            const amex =
                /^\d{15}$/;

            if (!(visaMaster.test(cardNumber) || amex.test(cardNumber))) {

                document.getElementById("cardNumberError").textContent =
                    "Card number must be 15 or 16 digits.";

                isValid = false;
            }
        }

        // Billing email validation
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(billingEmail.value)) {

            document.getElementById("billingEmailError").textContent =
                "Please enter a valid billing email.";

            isValid = false;
        }

        if (!isValid) {
            event.preventDefault();
        }
    });
}
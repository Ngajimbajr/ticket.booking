function setDateTime() {
    let now = new Date();
    let timeInput = document.getElementById("time");
    if (timeInput) {
        timeInput.value = now.toLocaleTimeString();
    }
}

function generateTicketNumber() {
    return "FB" + Math.floor(Math.random() * 1000000);
}

function generateTicket() {

    clearErrors();

    let name = document.getElementById("fullname");
    let from = document.getElementById("from");
    let to = document.getElementById("to");
    let date = document.getElementById("date");
    let price = document.getElementById("price");
    let time = document.getElementById("time").value;

    let isValid = true;

    if (name.value === "") {
        showError(name, "Please enter full name");
        isValid = false;
    }

    if (from.value === "") {
        showError(from, "Please select departure");
        isValid = false;
    }

    if (to.value === "") {
        showError(to, "Please select destination");
        isValid = false;
    }

    if (date.value === "") {
        showError(date, "Please select date");
        isValid = false;
    }

    if (price.value === "") {
        showError(price, "Please enter price");
        isValid = false;
    }

    if (from.value === to.value && from.value !== "") {
        alert("From and Destination cannot be the same!");
        isValid = false;
    }

    if (!isValid) {
        return false;
    }

    alert("Ticket successfully");

    let ticketNo = generateTicketNumber();

    document.getElementById("ticket").innerHTML = `
        <div class="ticket-card">
            <h2>MBAYABUS TICKET</h2>
            <hr>
            <p><strong>Ticket No:</strong> ${ticketNo}</p>
            <p><strong>Name:</strong> ${name.value}</p>
            <p><strong>From:</strong> ${from.value}</p>
            <p><strong>To:</strong> ${to.value}</p>
            <p><strong>Date:</strong> ${date.value}</p>
            <p><strong>Time:</strong> ${time}</p>
            <p><strong>Price:</strong> ${price.value} TZS</p>
            <p><strong>Status:</strong> Confirmed</p>
            <hr>
            <button onclick="printTicket()">Print Ticket</button>
        </div>
    `;

    document.querySelector("form").reset();
    setDateTime();

    return false;
}

function validateContact() {

    clearErrors();

    let name = document.getElementById("name");
    let phone = document.getElementById("phone");
    let email = document.getElementById("email");
    let message = document.getElementById("message");

    let isValid = true;

    if (name.value === "") {
        showError(name, "Enter your full name");
        isValid = false;
    }

    if (phone.value === "") {
        showError(phone, "Enter phone number");
        isValid = false;
    }

    if (email.value === "") {
        showError(email, "Enter email address");
        isValid = false;
    }

    if (message.value === "") {
        showError(message, "Write your message");
        isValid = false;
    }

    if (!isValid) {
        return false;
    }

    alert("Message Sent Successfully!");

    document.querySelector("form").reset();

    return false;
}

function showError(input, message) {

    input.classList.add("error");

    let error = document.createElement("div");
    error.className = "error-message";
    error.innerText = message;

    input.parentNode.insertBefore(error, input.nextSibling);
}

function clearErrors() {

    let errors = document.querySelectorAll(".error-message");
    errors.forEach(function(error) {
        error.remove();
    });

    let inputs = document.querySelectorAll("input, textarea, select");
    inputs.forEach(function(input) {
        input.classList.remove("error");
    });
}

function printTicket() {
    window.print();
}
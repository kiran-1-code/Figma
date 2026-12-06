function showMessage(message) {
    alert(message);
}

document.getElementById("registrationForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Registration Successful! Welcome to Sports Day 2026.");

    this.reset();

});

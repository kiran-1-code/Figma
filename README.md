# Ex09 Event Registration Web Application
# Date:25-11-2026
# AIM:
To design, develop and deploy a web application for event registration.

# DESIGN STEPS:
## Step 1:
Create a new frame.

## Step 2:
Select any one preset size of your choice.

## Step 3:
Select the shapes you need.

## Step 4:
Import images as needed.

## Step 5:
Create pages based on your need and link them.

## Step 6:
Validate the HTML and CSS code.

## Step 6:
Publish the website in the given URL.

# DESIGN TOOL:
Figma

# CODE:
```
index.html

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Saveetha Sports Day</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h1 class="main-heading">SAVEETHA SPORTS DAY 2026</h1>

    <div class="container">

        <div class="phone home">

            <div class="college-logo">
                <h2> SAVEETHA</h2>
                <p>ENGINEERING COLLEGE</p>
                <small>EDUCATION FOR EXCELLENCE</small>
            </div>

            <div class="home-content">
                <div class="college-emblem">🏆</div>

                <h2>SPORTS DAY EVENTS</h2>
                <p>Welcome to Sports Day 2026</p>

                <button class="login-btn"
                    onclick="showMessage('Login feature selected!')">
                    LOGIN
                </button>

                <button class="register-btn"
                    onclick="document.getElementById('registration').scrollIntoView({behavior:'smooth'})">
                    REGISTER
                </button>
            </div>

            <div class="sports-art">
                🏃 🏃‍♂️ 🏃
            </div>

            <p class="tagline">"BORN TO WIN"</p>

        </div>

        <div class="phone events">

            <h2 class="event-heading">SPORTS DAY EVENTS</h2>

            <div class="event-list">
                <p>★ &nbsp; CRICKET</p>
                <p>★ &nbsp; BADMINTON</p>
                <p>★ &nbsp; VOLLEYBALL</p>
                <p>★ &nbsp; 100 MTS</p>
                <p>★ &nbsp; 200 MTS</p>
                <p>★ &nbsp; 400 MTS</p>
                <p>★ &nbsp; 4×100 RELAY</p>
            </div>

            <div class="event-art">
                🏃‍♀️ 🏃 🏃‍♂️
            </div>

            <p class="event-footer">PLAY WITH PASSION!</p>

        </div>

        <div class="phone registration" id="registration">

            <h2 class="form-heading">EVENT REGISTRATION FORM</h2>
            <p class="form-subtitle">Fill in the details</p>

            <form id="registrationForm">

                <input type="text"
                    placeholder="Full Name" required>

                <select required>
                    <option value="">Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                </select>

                <input type="number"
                    placeholder="Age" min="1" max="100" required>

                <input type="text"
                    placeholder="Register Number" required>

                <input type="text"
                    placeholder="Department" required>

                <input type="tel"
                    placeholder="Mobile Number"
                    pattern="[0-9]{10}" required>

                <input type="email"
                    placeholder="Email ID" required>

                <select required>
                    <option value="">Events To Register</option>
                    <option>Cricket</option>
                    <option>Badminton</option>
                    <option>Volleyball</option>
                    <option>100 MTS</option>
                    <option>200 MTS</option>
                    <option>400 MTS</option>
                    <option>4×100 Relay</option>
                </select>

                <button type="submit" class="submit-btn">
                    REGISTER
                </button>

            </form>

            <p class="form-footer">ALL THE BEST!</p>

        </div>

    </div>

    <footer>
        Developed by: Kiran | 26014662
    </footer>

    <script src="script.js"></script>

</body>
</html>

scripts.js

function showMessage(message) {
    alert(message);
}

document.getElementById("registrationForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Registration Successful! Welcome to Sports Day 2026.");

    this.reset();

});

style.css

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: red;
    min-height: 100vh;
    padding: 12px;
}

.main-heading {
    text-align: center;
    color: blue;
    font-size: 25px;
    margin-bottom: 12px;
}

.container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 35px;
}

.phone {
    width: 320px;
    height: 650px;
    border: 6px solid darkgrey;
    border-radius: 38px;
    overflow: hidden;
    position: relative;
    padding: 22px;
    box-shadow: 0 5px 15px black;
}

/* HOME CARD */

.home {
    background: linear-gradient(
        150deg, pink, darkblue, black
    );
}

.college-logo {
    text-align: center;
    color: lightgreen;
    margin-top: 10px;
}

.college-logo h2 {
    font-size: 20px;
}

.college-logo p {
    font-size: 12px;
    font-weight: bold;
}

.college-logo small {
    font-size: 8px;
}

.home-content {
    text-align: center;
    margin-top: 48px;
}

.college-emblem {
    font-size: 75px;
    margin-bottom: 15px;
}

.home-content h2 {
    color: hotpink;
    font-size: 19px;
}

.home-content p {
    color: silver;
    font-size: 12px;
    margin: 10px;
}

button {
    cursor: pointer;
    border: none;
    font-weight: bold;
}

.login-btn,
.register-btn {
    display: block;
    width: 145px;
    margin: 22px auto;
    padding: 14px;
    background: orangered;
    color: white;
    font-size: 15px;
    border-radius: 5px;
    box-shadow: 0 3px 4px black;
}

.sports-art {
    position: absolute;
    bottom: 42px;
    left: 0;
    width: 100%;
    text-align: center;
    font-size: 38px;
    background: linear-gradient(
        transparent, 
    );
    padding: 18px 0;
}

.tagline {
    position: absolute;
    bottom: 12px;
    width: 100%;
    left: 0;
    text-align: center;
    color: forestgreen;
    font-weight: bold;
    font-size: 12px;
}

/* EVENTS CARD */

.events {
    background: linear-gradient(
        160deg, orange, forestgreen, black
    );
}

.event-heading {
    text-align: center;
    color: royalblue;
    font-size: 19px;
    margin-top: 65px;
    margin-bottom: 35px;
}

.event-list {
    padding-left: 18px;
}

.event-list p {
    color: blanchedalmond;
    font-weight: bold;
    font-size: 14px;
    margin-bottom: 24px;
}

.event-art {
    position: absolute;
    bottom: 40px;
    left: 0;
    width: 100%;
    text-align: center;
    font-size: 36px;
    padding: 20px 0;
    background: linear-gradient(
        transparent, red, honeydew
    );
}

.event-footer {
    position: absolute;
    bottom: 12px;
    text-align: center;
    width: 100%;
    left: 0;
    color: fuchsia;
    font-size: 11px;
    font-weight: bold;
}

.registration {
    background: linear-gradient(
        145deg, gold, white, black
    );
}

.form-heading {
    color: rosybrown;
    font-size: 18px;
    margin-top: 30px;
}

.form-subtitle {
    color: darkorange;
    font-size: 12px;
    margin: 8px 0 18px;
}

#registrationForm input,
#registrationForm select {
    width: 100%;
    height: 36px;
    margin-bottom: 12px;
    border: none;
    border-radius: 5px;
    padding: 8px;
    background: white;
    font-size: 12px;
    outline: none;
}

.submit-btn {
    display: block;
    background: floralwhite;
    color: white;
    padding: 12px 25px;
    margin: 12px auto;
    border-radius: 5px;
    box-shadow: 0 3px 4px black;
}

.form-footer {
    text-align: center;
    color: teal;
    font-size: 11px;
    font-weight: bold;
    margin-top: 12px;
}

footer {
    text-align: center;
    color: black;
    font-size: 12px;
    margin-top: 12px;
}

@media (max-width: 1050px) {
    .container {
        flex-wrap: wrap;
    }

    .phone {
        width: 320px;
    }
}


```
# OUTPUT:
<img width="700" height="500" alt="Screenshot 2026-12-06 225415" src="https://github.com/user-attachments/assets/5f21d5c3-dcf4-459f-93a7-14e0e996151a" />

# RESULT:
The program to design, develop and deploy a web application for event registration is completed successfully.

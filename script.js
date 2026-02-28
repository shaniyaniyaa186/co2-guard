let monitoring;
let readings = [];

/* LOGIN SYSTEM */
function login() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
    let loginResult = document.getElementById("loginResult");

    if (username === "admin" && password === "1234") {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
    } else {
        loginResult.innerHTML = "Invalid Username or Password";
        loginResult.style.color = "red";
    }
}

/* LOGOUT */
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}

/* SHOW MONITOR SECTION */
function checkAir() {
    document.getElementById("monitorSection").style.display = "block";
}

/* START MONITORING */
function startMonitoring() {

    monitoring = setInterval(function() {

        let co2 = Math.floor(Math.random() * 2500) + 400;

        document.getElementById("co2Value").innerHTML = co2 + " ppm";

        analyzeCO2(co2);

        readings.push(co2);

    }, 3000);
}

/* STOP MONITORING */
function stopMonitoring() {
    clearInterval(monitoring);
}

/* ANALYSIS FUNCTION */
function analyzeCO2(value) {

    let status = document.getElementById("status");

    if (value <= 800) {
        status.innerHTML = "Good Air Quality";
        status.style.color = "green";
    }
    else if (value <= 1000) {
        status.innerHTML = "Moderate - Improve Ventilation";
        status.style.color = "orange";
    }
    else if (value <= 2000) {
        status.innerHTML = "Poor Ventilation - Health Risk";
        status.style.color = "red";
    }
    else {
        status.innerHTML = "Unhealthy Air - Immediate Action Required";
        status.style.color = "darkred";
    }
}

/* GENERATE REPORT */
function generateReport() {

    if (readings.length === 0) {
        alert("No monitoring data available!");
        return;
    }

    let max = Math.max(...readings);
    let min = Math.min(...readings);
    let avg = readings.reduce((a,b)=>a+b,0)/readings.length;

    alert(
        "CO2 Monitoring Report\n\n" +
        "Total Readings: " + readings.length + "\n" +
        "Maximum: " + max + " ppm\n" +
        "Minimum: " + min + " ppm\n" +
        "Average: " + avg.toFixed(2) + " ppm\n\n" +
        (avg > 1000 ?
        "Conclusion: Improve Ventilation Immediately." :
        "Conclusion: Air Quality Acceptable.")
    );
}
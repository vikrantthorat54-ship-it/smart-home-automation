
let lightOn = false;
let fanOn = false;
let acOn = false;
let temperature = 24;
let autoMode = false;

function getStatus(id) {
    return document.getElementById(id).innerText === "ON";
}

function calculateTotalPower() {
    let power = 0;

    if (lightOn) power += 10;
    if (fanOn) power += 30;
    if (acOn) power += 100;

    if (getStatus("bedroomStatus")) power += 20;
    if (getStatus("livingroomStatus")) power += 30;
    if (getStatus("kitchenStatus")) power += 40;

    return power;
}

function notify(message) {
    document.getElementById("notification").innerText = message;
}

function toggleLight() {
    lightOn = !lightOn;
    document.getElementById("lightStatus").innerText = lightOn ? "ON" : "OFF";
    notify("Smart Light switched " + (lightOn ? "ON" : "OFF"));
    updateSmartDashboard();
}

function toggleFan() {
    fanOn = !fanOn;
    document.getElementById("fanStatus").innerText = fanOn ? "ON" : "OFF";
    notify("Smart Fan switched " + (fanOn ? "ON" : "OFF"));
    updateSmartDashboard();
}

function toggleAC() {
    acOn = !acOn;
    document.getElementById("acStatus").innerText = acOn ? "ON" : "OFF";
    notify("Air Conditioner switched " + (acOn ? "ON" : "OFF"));
    updateSmartDashboard();
}

function changeTemp(value) {
    temperature = Math.max(16, Math.min(30, temperature + value));
    document.getElementById("temperature").innerText = temperature + "°C";
    notify("Temperature changed to " + temperature + "°C");
}

function controlRoom(room, status) {
    document.getElementById(room + "Status").innerText = status ? "ON" : "OFF";
    notify(room.toUpperCase() + " light switched " + (status ? "ON" : "OFF"));
    updateRoomEnergy();
    updateSmartDashboard();
}

function updateClock() {
    const now = new Date();
    document.getElementById("clock").innerText = now.toLocaleTimeString();
    document.getElementById("date").innerText = now.toDateString();
}

function updateRoomEnergy() {
    const values = {
        bedroom: getStatus("bedroomStatus") ? 20 : 0,
        livingroom: getStatus("livingroomStatus") ? 30 : 0,
        kitchen: getStatus("kitchenStatus") ? 40 : 0
    };

    for (const room in values) {
        document.getElementById(room + "ChartValue").innerText = values[room] + " W";
        document.getElementById(room + "Bar").style.width = values[room] + "%";
    }
}

function updateSmartDashboard() {
    const power = calculateTotalPower();

    document.getElementById("totalPower").innerText = power + " W";

    const energy = (power * 8) / 1000;
    document.getElementById("dailyEnergy").innerText = energy.toFixed(2) + " kWh";

    const score = Math.max(0, Math.round((1 - power / 230) * 100));
    document.getElementById("savingScore").innerText = score + "%";

    if (autoMode) {
        runAutoAnalysis();
    }
}

function analyzeEnergy() {
    const recommendations = [];
    const power = calculateTotalPower();

    if (lightOn) recommendations.push("💡 Switch OFF the main light when not needed.");
    if (fanOn) recommendations.push("🌀 Switch OFF the fan when the room is empty.");
    if (acOn) recommendations.push("❄️ Use a moderate AC temperature.");
    if (getStatus("bedroomStatus")) recommendations.push("🛏️ Check whether the bedroom light is needed.");
    if (getStatus("livingroomStatus")) recommendations.push("🛋️ Turn off the living room light when unused.");
    if (getStatus("kitchenStatus")) recommendations.push("🍳 Turn off the kitchen light when unused.");

    document.getElementById("analysisStatus").innerText =
        "Current simulated power usage: " + power + " W";

    document.getElementById("recommendations").innerText =
        recommendations.length > 0
        ? "Potential energy-saving opportunities:\n\n" + recommendations.join("\n\n")
        : "✅ All simulated devices are OFF. Excellent!";

    notify("Energy analysis completed.");
}

function toggleAutoMode() {
    autoMode = !autoMode;

    document.getElementById("autoButton").innerText =
        autoMode ? "Disable Auto Mode" : "Enable Auto Mode";

    document.getElementById("autoStatus").innerText =
        autoMode ? "Auto Mode: ON" : "Auto Mode: OFF";

    if (autoMode) {
        runAutoAnalysis();
        notify("Automatic energy monitoring enabled.");
    } else {
        document.getElementById("autoResult").innerText =
            "Automatic monitoring is currently disabled.";
        notify("Automatic energy monitoring disabled.");
    }
}

function runAutoAnalysis() {
    const power = calculateTotalPower();
    const result = document.getElementById("autoResult");

    if (power >= 100) {
        result.innerText =
            "⚠️ HIGH ENERGY USAGE DETECTED!\n\n" +
            "Current simulated load: " + power + " W\n" +
            "Suggestion: Check active appliances and switch off anything not needed.";
    } else if (power >= 50) {
        result.innerText =
            "🟡 MODERATE ENERGY USAGE\n\n" +
            "Current simulated load: " + power + " W\n" +
            "Suggestion: Review active room lights and appliances.";
    } else {
        result.innerText =
            "🟢 ENERGY USAGE IS LOW\n\n" +
            "Current simulated load: " + power + " W\n" +
            "Keep using electricity responsibly!";
    }
}

function generateReport() {
    const power = calculateTotalPower();
    const energy = (power * 8) / 1000;
    const rate = 8;
    const cost = energy * rate;

    document.getElementById("reportPower").innerText =
        "Current Power: " + power + " W";

    document.getElementById("reportEnergy").innerText =
        "Estimated Consumption: " + energy.toFixed(2) + " kWh";

    document.getElementById("reportCost").innerText =
        "Estimated Electricity Cost: ₹" + cost.toFixed(2);

    document.getElementById("reportSaving").innerText =
        "Potential Saving: ₹" + cost.toFixed(2);

    document.getElementById("reportMessage").innerText =
        "Report generated! Estimates assume 8 hours of use at ₹8 per unit. " +
        "Potential saving assumes all simulated devices remain OFF.";

    notify("Smart Energy Saving Report generated!");
}

// INITIALIZE DASHBOARD
updateClock();
updateRoomEnergy();
updateSmartDashboard();

setInterval(updateClock, 1000);

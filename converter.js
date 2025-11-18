function updateTemperature() {
    let val = parseFloat(document.getElementById("tempInput").value);
    let unit = document.getElementById("tempUnit").value;

    let c, f, k;

    if (unit === "c") {
        c = val;
        f = c * 9/5 + 32;
        k = c + 273.15;
    } else if (unit === "f") {
        f = val;
        c = (f - 32) * 5/9;
        k = c + 273.15;
    } else {
        k = val;
        c = k - 273.15;
        f = c * 9/5 + 32;
    }

    document.getElementById("tempResult").innerText = `= ${c.toFixed(2)}°C`;
    document.getElementById("tempDetail").innerText =
`Celsius : ${c.toFixed(2)}°C
Fahrenheit : ${f.toFixed(2)}°F
Kelvin : ${k.toFixed(2)} K`;
}

function updateLength() {
    let val = parseFloat(document.getElementById("lenInput").value);
    let unit = document.getElementById("lenUnit").value;

    let meters;

    switch (unit) {
        case "m": meters = val; break;
        case "cm": meters = val / 100; break;
        case "km": meters = val * 1000; break;
        case "ft": meters = val * 0.3048; break;
        case "inch": meters = val * 0.0254; break;
    }

    document.getElementById("lenResult").innerText = `= ${meters.toFixed(2)} m`;

    document.getElementById("lenDetail").innerText =
`Meter : ${meters.toFixed(4)} m
Kilometer : ${(meters/1000).toFixed(6)} km
Centimeter : ${(meters*100).toFixed(2)} cm
Feet : ${(meters/0.3048).toFixed(4)} ft
Inch : ${(meters/0.0254).toFixed(4)} in`;
}

function updateWeight() {
    let val = parseFloat(document.getElementById("weightInput").value);
    let unit = document.getElementById("weightUnit").value;

    let kg;

    switch (unit) {
        case "kg": kg = val; break;
        case "g": kg = val / 1000; break;
        case "lb": kg = val * 0.453592; break;
    }

    document.getElementById("weightResult").innerText = `= ${kg.toFixed(2)} kg`;

    document.getElementById("weightDetail").innerText =
`Kilogram : ${kg.toFixed(4)}
Gram : ${(kg * 1000).toFixed(2)}
Pound : ${(kg / 0.453592).toFixed(4)} lb`;
}

document.querySelectorAll("input, select").forEach(el => {
    el.addEventListener("input", () => {
        updateTemperature();
        updateLength();
        updateWeight();
    });
});



updateTemperature();
updateLength();
updateWeight();

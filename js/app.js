async function getRates() {
    try {
        const response = await fetch("https://api.exchangerate-api.com/v4/latest/ETB?access_key=9b2b2dfba35e59129f2de9c4a5651e74&symbols=USD,EUR,GBP");
        const data = await response.json();

        // Invert rates to show 1 USD/EUR/GBP = ? ETB
        const usdRate = (1 / data.rates.USD).toFixed(2);
        const eurRate = (1 / data.rates.EUR).toFixed(2);
        const gbpRate = (1 / data.rates.GBP).toFixed(2);

        document.getElementById("usd-rate").innerText = `1 USD = ${usdRate} ETB`;
        document.getElementById("eur-rate").innerText = `1 EUR = ${eurRate} ETB`;
        document.getElementById("gbp-rate").innerText = `1 GBP = ${gbpRate} ETB`;

    } catch (error) {
        console.error("Error fetching rates:", error);
        document.getElementById("usd-rate").innerText = "Error";
        document.getElementById("eur-rate").innerText = "Error";
        document.getElementById("gbp-rate").innerText = "Error";
    }
}

// Initial fetch
getRates();

// Refresh button
document.getElementById("refresh-btn").addEventListener("click", getRates);

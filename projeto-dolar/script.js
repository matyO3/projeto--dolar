async function getDolar() {
    try {
    let response = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL");
    let data = await response.json();
    let dolar = data.USDBRL;
    
    document.getElementById("high").textContent = "R$ " + parseFloat(dolar.high).toFixed(2);
    document.getElementById("low").textContent = "R$ " + parseFloat(dolar.low).toFixed(2);
    } catch (error) {
    document.getElementById("high").textContent = "Erro ao carregar";
    document.getElementById("low").textContent = "Erro ao carregar";
    console.error(error);
    }
    }
    
    getDolar();
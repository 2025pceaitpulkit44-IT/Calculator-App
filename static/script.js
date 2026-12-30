console.log("Hello, World!");
let display = "";
function appendToDisplay(value) {

    display += value;
    document.querySelector(".display").innerText = display;

}
function clearDisplay() {
    display = "";
    document.querySelector(".display").innerText = display;
}
async function calculate() {

    let response = await fetch('/calculate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ expression: display })
    })
    let data = await response.json();
    display = String(data.result);
    document.querySelector(".display").innerText = display;
}
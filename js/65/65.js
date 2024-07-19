'use script'

function FtoC(fTemp) {
    return (fTemp - 32) * 5 / 9;
}
function CtoF(cTemp) {
    return (cTemp / 5) * 9 + 32;
}
console.log(FtoC(100));
console.log(CtoF(100));

const farButton = document.querySelector('#f2C');
farButton.addEventListener('click', function () {
    const input = prompt("Enter a Farenheit temperature");
    if (isNaN(input) || input === "") {
        alert("Please enter a valid number")
    }
    else if (input !== null) {
        alert(FtoC(input));
    }
});

const celButton = document.querySelector('#c2F');
celButton.addEventListener('click', function () {
    const input = prompt("Enter a Celcius temperature");
    if (isNaN(input) || input === "") {
        alert("Please enter a valid number")
    }
    else if (input !== null) {
        alert(CtoF(input));
    }
});
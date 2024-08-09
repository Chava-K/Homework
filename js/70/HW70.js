(function () {
    'use strict';
    const myButton = document.querySelector('#colorButton');
    let interval;
    const paragraph = document.querySelector('#paragraph');

    function changeColors() {
        let randomBackColor = Math.floor(Math.random() * 16777215).toString(16);
        let randomTextColor = Math.floor(Math.random() * 16777215).toString(16);
        document.body.style.backgroundColor = "#" + randomBackColor;
        paragraph.style.color = "#" + randomTextColor;
    }

    myButton.addEventListener('click', function () {

        if (!interval) {
            myButton.innerText = 'Stop';
            interval = setInterval(function () {
                changeColors();
            }, 1000);
        }
        else {
            myButton.innerText = 'Start';
            clearInterval(interval);
            interval = false;
            document.body.style.backgroundColor = 'white';
            paragraph.style.color = 'black';
        }
    });
}());
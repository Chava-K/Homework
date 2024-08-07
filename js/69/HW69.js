(function () {
    'use strict';
    const mySpan = document.querySelector('#theSpan');
    let innerNumber = 1;

    mySpan.addEventListener('click', function () {
        const myNewButton = document.createElement('button');
        mySpan.appendChild(myNewButton);
        myNewButton.innerText = ++innerNumber;
    });
}());
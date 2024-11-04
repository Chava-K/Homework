(function () {
    'use strict';
    const goButton = document.querySelector('#goButton');
    const searchInput = document.querySelector('#searchInput');
    
    goButton.addEventListener('click', () => {
        console.log(searchInput.value);
    });
}());
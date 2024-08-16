(function () {
    'use strict';
    function myMap(array, callback) {
        let newArray = [];
        array.forEach(element => {
            newArray.push(callback(element));
        });
        return newArray;
    }
    const arr = [1, 2, 3];
    console.log(`original array: [${arr}]`);
    console.log(`array after calling myMap [${myMap(arr, (x) => x * 2)}]`);
}());

window.app = window.app || {};
window.app.counter = (function (theModule) {
    'use strict';
    let count = 0;
    theModule.increment = () => ++count;
    theModule.getCount = () => count;

    return theModule;

}(window.app.counter || {}));
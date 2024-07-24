'use strict';
let testArray = ['A', 'b', 'C'];

//#1
function every(myArray, test) {
    for (let i = 0; i < myArray.length; i++) {
        if (!test(myArray[i])) {
            return false;
        }
    }
    return true;
}
console.log(every(testArray, letter => letter === letter.toUpperCase()));
console.log(every(testArray, letter => letter === letter.toLowerCase()));
console.log(testArray.every(letter => letter === letter.toLowerCase()));

//#2
function some(myArray, test) {
    for (let i = 0; i < myArray.length; i++) {
        if (test(myArray[i])) {
            return true;
        }
    }
    return false;
}
console.log(some(testArray, letter => letter === letter.toUpperCase()));
console.log(some(testArray, letter => letter === letter.toLowerCase()));
console.log(testArray.some(letter => letter === letter.toLowerCase()));

//#3
function onlyIf(array, test, action) {
    for (let i = 0; i < array.length; i++) {
        if (test(array[i])) {
            action(array[i]);
        }
    }
}

//#4
function onlyIf2(array, test, action) {
    let filteredArray = array.filter(element => test(element));
    filteredArray.forEach(element => {
        action(element);
    });
    return filteredArray;
}

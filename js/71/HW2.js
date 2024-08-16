window.app = window.app || {};

window.app.counter2 = (function (theModule) {
    'use strict';
    theModule.createCounter = function () {
        let count = 0;
        return {
            increment() {
                return ++count;
            }, getCount() {
                return count;
            }
        };
    };

    return theModule;

}(window.app.counter2 || {}));

window.pcs = function (selector) {
    'use strict';


    function setCss(element, property, value) {
        element.style[property] = value;
    }


    function getCss(element, property) {
        return getComputedStyle(element)[property];
    }


    function on(element, event, callback) {
        element.addEventListener(event, callback);
    }

    function randomBackColor() {
        let randomColor = Math.floor(Math.random() * 16777215).toString(16);
        element.style.backgroundColor = "#" + randomColor;
    }

    const element = document.querySelector(selector);

    return {
        css: function (property, value) {
            if (arguments.length === 2) {
                setCss(element, property, value);
                return this;
            } else {
                return getCss(element, property, value);
            }
        },
        hide: function () {
            setCss(element, 'display', 'none');
            return this;
        },
        show: function () {
            setCss(element, 'display', 'block');
            return this;
        },
        on: function (event, callback) {
            on(element, event, callback);
            return this;
        },
        click: function (callback) {
            on(element, 'click', callback);
            return this;
        },
        changeColor: function (intervalLength, speed) {
            const orginalBackround = getCss(element, 'backgroundColor');

            let interval = setInterval(function () {
                setCss(element, 'background-color', randomBackColor());
            }, speed || 1000);

            setTimeout(() => {
                clearInterval(interval);
                element.style.backgroundColor = orginalBackround;
            }, intervalLength);
            return this;
        }
    };
};

(function () {
    'use strict';

    function Vehicle(color) {
        this.color = color;
    }
    Vehicle.prototype.go = function (speed) {
        Vehicle.prototype.speed = speed;
        console.log(`now going at speed ${this.speed}`);
    };
    Vehicle.prototype.print = function () {
        console.log(`I am ${this.color} and my speed is ${this.speed}`);
    };

    function Plane(color) {
        this.color = color;
    }
    Plane.prototype = Object.create(Vehicle.prototype);
    Plane.prototype.go = function (speed) {
        Plane.prototype.speed = speed;
        console.log(`now flying at speed ${this.speed}`);
    };

    const car = new Vehicle('black');
    car.go(30);
    car.print();

    const boeing = new Plane('white');
    boeing.go(4000);
    boeing.print();

    console.log(boeing);
    console.log(car);
}());
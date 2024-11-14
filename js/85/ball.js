(function () {
    'use strict';
    const createButton = document.querySelector('button');
    const color = document.querySelector('#inputColor');
    const sizeInput = document.querySelector('#inputRadius');
    const theCanvas = document.querySelector('#theCanvas');
    const context = theCanvas.getContext('2d');
    let balls = [];

    function resizeCanvas() {
        theCanvas.width = window.innerWidth;
        theCanvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resizeCanvas);

    resizeCanvas();

    createButton.addEventListener('click', () => {
        const newBall = new Ball(color.value, +sizeInput.value, theCanvas, context);
        balls.push(newBall);
        console.log(newBall);
    });

    setInterval(() => {
        context.clearRect(0, 0, theCanvas.width, theCanvas.height);
        balls.forEach(ball => ball.bounce());
    }, 10);
}());

class Ball {
    constructor(color, size, canvas, context) {
        this.color = color;
        this.RADIUS = size || 50;
        this.x = this.RADIUS;
        this.y = this.RADIUS;
        this.theCanvas = canvas;
        this.context = context;
        this.dx = 1;
        this.dy = 2.5;
    }

    bounce() {
        this.context.beginPath();
        this.context.fillStyle = this.color;

        this.x += this.dx;
        this.y += this.dy;

        if (this.x >= this.theCanvas.width - this.RADIUS || this.x <= this.RADIUS) {
            this.dx = -this.dx;
        }

        if (this.y >= this.theCanvas.height - this.RADIUS || this.y <= this.RADIUS) {
            this.dy = -this.dy;
        }

        this.context.arc(this.x, this.y, this.RADIUS, 0, Math.PI * 2);
        this.context.fill();
    }
}

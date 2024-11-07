(function(){
'use strict';
const canvas = document.querySelector('#myCanvas');
const context = canvas.getContext('2d');

context.fillRect(10,0,500,200);
context.fillStyle='green';
context.fillRect(10,210,200,200);

context.beginPath();
context.moveTo(10,205);
context.lineTo(510,205);
context.strokeStyle='red';
context.stroke();

//context.beginPath();
context.moveTo(215,205);
context.lineTo(215,410);
context.stroke();

context.fillStyle='blue';
context.fillRect(220,210,290,200);
context.stroke();

context.fillStyle='red';
context.beginPath();
context.arc(360, 310, 90, 0, Math.PI * 2);
context.fill();

const img = document.createElement('img');
  img.src = 'images/star.png';

  img.onload = () => {
    context.drawImage(img, 170, 25, 160, 150);
  };
}());
//add apples- cx overlap,eat,random
//add button on top to restart game at any point

(function () {
    'use strict';
    const theCanvas = document.querySelector('#theCanvas');
    const context = theCanvas.getContext('2d');
    const snake = document.createElement('img');
    snake.src = 'media/snake.png';
    const imageSize = 90;
    const apple = document.createElement('img');
    apple.src = 'media/apple.png';

    let x = - imageSize;
    let y = 0;
    let direction = 'ArrowRight';

    const divWidth = 340;
    const divHeight = 180;
    let offsetLeft = -(divWidth / 2);
    let offsetTop = -(divHeight / 2);
    let interval;

    function resizeCanvas() {
        theCanvas.width = window.innerWidth - (window.innerWidth % imageSize);
        theCanvas.height = window.innerHeight - (window.innerHeight % imageSize);
    }
    document.addEventListener('keydown', e => {
        switch (e.key) {
            case 'ArrowRight':
            case 'ArrowLeft':
            case 'ArrowUp':
            case 'ArrowDown':
                direction = e.key;
        }
    });
    function setTheInterval() {
        interval = setInterval(() => {
            context.clearRect(0, 0, theCanvas.width, theCanvas.height);
            switch (direction) {
                case 'ArrowRight':
                    x += imageSize;
                    break;
                case 'ArrowLeft':
                    x -= imageSize;
                    break;
                case 'ArrowUp':
                    y -= imageSize;
                    break;
                case 'ArrowDown':
                    y += imageSize;
                    break;
            }
            /////DEAL W/ HITS, OTHERWISE PAINT
            if (x >= theCanvas.width - imageSize ||
                y >= theCanvas.height - imageSize) {
                context.drawImage(snake, x, y);
                endGame();
                console.log('ur out');
            }
            if (y < 0) {
                context.drawImage(snake, x, y + imageSize);
                endGame();
                console.log('ur out hit top');
            }
            if (x < 0) {
                context.drawImage(snake, x + imageSize, y);
                console.log('ur out hit left side');
                endGame();
            }
            else {
                context.drawImage(snake, x, y);
                console.log('good');
            }
        }, 500);
    }
    function playGame() {
        direction = 'ArrowRight';
        x = - imageSize;
        y = 0;
        setTheInterval();
        //snake.onload = () => {
        //context.drawImage(snake, x , y );
        //context.drawImage(snake, x-imageSize , y-imageSize );
        //};
        // apple.onload = () => {
        //     for (let i = 0; i < 4; i++) {
        //         console.log('apple');
        //         context.drawImage(apple, x + imageSize, y + imageSize);
        //     }
        // };
    }
    function gameOver() {
        const div = document.createElement('div');
        div.className = 'div';
        div.style.width = `${divWidth}px`;
        div.style.height = `${divHeight}px`;
        div.style.marginTop = `${offsetTop}px`;
        div.style.marginLeft = `${offsetLeft}px`;

        const msgDiv = document.createElement('H1');
        msgDiv.innerText = 'GAME OVER';
        msgDiv.style.overflow = 'auto';
        msgDiv.style.textAlign = 'center';
        div.appendChild(msgDiv);

        const buttonDiv = document.createElement('div');
        const newGameButton = document.createElement('button');
        newGameButton.innerText = 'New Game';
        newGameButton.className = 'button';

        const okButton = document.createElement('button');
        okButton.innerText = 'Ok';
        okButton.className = 'button';

        buttonDiv.appendChild(newGameButton);
        buttonDiv.appendChild(okButton);
        div.appendChild(buttonDiv);
        document.body.appendChild(div);

        okButton.addEventListener('click', () => {
            div.remove();
        });
        newGameButton.addEventListener('click', () => {
            div.remove();
            ////////
            playGame();
        });
        return div;
    }
    function endGame() {
        clearInterval(interval);
        const over = gameOver();
        over.style.display = 'block';
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    playGame();
}());
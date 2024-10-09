//parts affecting page size
//inconsistent: parts load spaced correctly
//when change screen size stored parts dx adapt..

(function () {
    'use strict';
    let dragging;
    let offset;
    let nextIndex = 1;
    let upTo = 1;
    const parts = document.querySelectorAll('.part');
    const savedParts = {};
    const resetButton = document.querySelector('#restart');

    resetButton.addEventListener('click', () => {
        localStorage.clear();
        location.reload();
    });

    parts.forEach(part => {
        const wid = part.offsetWidth;
        part.style.left = `${upTo}px`;
        upTo += wid;

        if (localStorage.imagePositions) {
            const restoredImages = JSON.parse(localStorage.imagePositions);
            restoredImages.forEach(image => {
                savedParts[image.id] = image;
                if (part.id === image.id) {
                    part.style.left = `${image.x}px`;
                    part.style.top = `${image.y}px`;
                }
            });
        }

        part.addEventListener('mousedown', e => {
            e.preventDefault();
            dragging = part;
            dragging.style.zIndex = nextIndex++;
            offset = { x: e.offsetX, y: e.offsetY };
        });
    });

    document.addEventListener('mousemove', e => {
        if (dragging) {
            dragging.style.left = `${e.pageX - offset.x}px`;
            dragging.style.top = `${e.pageY - offset.y}px`;
        }
    });
    document.addEventListener('mouseup', () => {
        if (dragging) {
            savedParts[dragging.id] = {
                id: dragging.id,
                x: dragging.offsetLeft,
                y: dragging.offsetTop
            };
            localStorage.imagePositions = JSON.stringify(Object.values(savedParts));
            dragging = null;
        }
    });
}());
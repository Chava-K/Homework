/*global google */
(function () {
    'use strict';
    const map = new google.maps.Map(document.querySelector("#map"), {
        center: { lat: 40.62058684689392, lng: -73.95323201336035 },
        zoom: 9
    });
    const drawingManager = new google.maps.drawing.DrawingManager();
    drawingManager.setMap(map);

    const markers = [];
    if (localStorage.markers) {
        const restoreMarkers = JSON.parse(localStorage.markers);
        restoreMarkers.forEach(element => {
            new google.maps.Marker({
                map,
                position: element.position,
            });
            markers.push(element);
        });
    }
    const circles = [];
    if (localStorage.circles) {
        const restoreCircles = JSON.parse(localStorage.circles);
        restoreCircles.forEach(element => {
            new google.maps.Circle({
                map,
                center: element.center,
                radius: element.radius
            });
            circles.push(element);
        });
    }
    const rectangles = [];
    if (localStorage.rectangles) {
        const restoreRectangles = JSON.parse(localStorage.rectangles);
        restoreRectangles.forEach(element => {
            new google.maps.Rectangle({
                map,
                bounds: element.bounds
            });
            rectangles.push(element);
        });
    }
    const polylines = [];
    if (localStorage.polylines) {
        const restoreLines = JSON.parse(localStorage.polylines);
        restoreLines.forEach(element => {
            new google.maps.Polyline({
                map,
                path: element.path
            });
            polylines.push(element);
        });
    }
    const polygons = [];
    if (localStorage.polygons) {
        const restorePolygons = JSON.parse(localStorage.polygons);
        restorePolygons.forEach(element => {
            new google.maps.Polygon({
                map,
                path: element.path
            });
            polygons.push(element);
        });
    }

    drawingManager.addListener('overlaycomplete', function (event) {
        const overlay = event.overlay;
        switch (event.type) {
            case 'marker':
                markers.push({ position: overlay.getPosition() });
                localStorage.markers = JSON.stringify(markers);
                break;
            case 'circle':
                circles.push({ radius: overlay.getRadius(), center: overlay.getCenter() });
                localStorage.circles = JSON.stringify(circles);
                break;
            case 'rectangle':
                rectangles.push({ bounds: overlay.getBounds() });
                localStorage.rectangles = JSON.stringify(rectangles);
                break;
            case 'polyline':
                polylines.push({ path: overlay.getPath().getArray() });
                localStorage.polylines = JSON.stringify(polylines);
                break;
            case 'polygon':
                polygons.push({ path: overlay.getPath().getArray() });
                localStorage.polygons = JSON.stringify(polygons);
                break;
            default: console.log('void');
        }
    });
}());
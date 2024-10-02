/*global google*/
(async function () {
    'use strict';
    const { Map } = await google.maps.importLibrary("maps");
    const { AdvancedMarkerElement } = await google.maps.importLibrary('marker');

    const input = document.querySelector('#searchInput');
    const submitted = document.querySelector('#submitInput');
    const resultDiv = document.querySelector('#resultDiv');

    const infowindow = new google.maps.InfoWindow();
    const bounds = new google.maps.LatLngBounds();

    const myUsername = 'chavi2024';
    const startPosition = {
        lat: 40.63153392328001,
        lng: -98.04023538786245
    };

    const map = new Map(
        document.querySelector('#map'), {
        zoom: 2,
        center: startPosition,
        mapId: 'DEMO_MAP_ID',
    });
    const markers = [];
    let isZoomed = false;
    let currentZoom = map.getZoom();

    function setUpMarkers(newPosition, element) {
        const marker = new AdvancedMarkerElement({
            map: map,
            position: newPosition,
            title: element.title,
        });
        markers.push(marker);
        bounds.extend(newPosition);
        marker.addListener("click", () => {
            infowindow.setContent(`<div class="text-center"><h5>${element.title}</h5>
                                    <img class="infoPic" src="${element.thumbnailImg}"/>
                                    ${element.summary} <hr>
                                    For more information, see:<a target="_blank" href="https://${element.wikipediaUrl}"> ${element.wikipediaUrl}"</div>`);
            infowindow.open({
                anchor: marker,
                map,
            });
        });
        zoomIntoMarker(element, newPosition);
    }

    function zoomIntoMarker(element, newPosition) {
        resultDiv.addEventListener('click', (e) => {
            if (e.target.textContent === element.title) {
                if (isZoomed) {
                    map.setZoom(currentZoom);
                }
                setTimeout(() => {
                    map.panTo(newPosition);
                    map.setZoom(18);
                    isZoomed = true;
                }, 1000);
            }
        });
    }
    function clear() {
        markers.forEach(m => {
            m.setMap(null);
        });
        markers.length = 0;
        resultDiv.innerHTML = '';
    }

    submitted.addEventListener('click', async () => {

        try {
            clear();
            if (!input.value) {
                throw new Error();
            }
            const search = await fetch(`http://api.geonames.org/wikipediaSearch?q=${input.value}&maxRows=50&username=${myUsername}&type=json`);
            const searchData = await search.json();
            if (!search.ok) {
                throw new Error(`${search.status} - ${search.statusText} - ${searchData.message}`);
            }
            let number = 0;

            searchData.geonames.forEach(element => {
                number++;
                const newPosition = { lat: element.lat, lng: element.lng };
                setUpMarkers(newPosition, element);
                resultDiv.innerHTML += `<div>${number}-<span>${element.title}</span><hr></div>`;
            });
            map.fitBounds(bounds);
        }
        catch (e) {
            console.error(e);
            resultDiv.innerHTML = 'Search failed, please try again';
        }
    });
}());
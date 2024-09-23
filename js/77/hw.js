/*global $*/
(async function () {
    'use strict';
    try {
        const videoList = $('.videoList');
        const theVideo = $('video');
        const response = await fetch('videoList.json');
        if (!response.ok) {
            throw new Error(`${response.status}-${response.statusText}`);
        }
        const loadedVideos = await response.json();

        loadedVideos.forEach(video => {
            if (!video.picture) {
                video.picture = "media/ElHanaar.png";
            }
            const addedVideo = $(`<div class="video" value=${video.id}><img src="${video.picture}"> <span>${video.name}</span> </div>`).appendTo(videoList);
            addedVideo.click(() => {
                theVideo.attr('src', video.video);
                theVideo[0].play();
                $('.has-video').show();
            });
        });
    } catch (e) {
        console.error(e);
    }

}());
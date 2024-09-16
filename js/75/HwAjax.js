/* global $*/
(function () {
    'use strict';
    const file = $('#fileRequested');
    const load = $('#loadButton');
    const displayContent = $('#fileContent');
    const spinner = $('img');

    displayContent.css('background-color', 'blue');
    spinner.css('display', 'none');

    load.click(() => {
        spinner.show();
        displayContent.empty();
        fetch(file.val())
            .then(r => {
                if (r.status >= 400) {
                    throw new Error(`SMALL ERROR ${r.status}-${r.statusText}`);
                }
                return r.text();
            })
            .then(t => {
                displayContent.append(t);
            }).catch(e => {
                displayContent.append(e);
            })
            .finally(() => spinner.hide());
    });

}());
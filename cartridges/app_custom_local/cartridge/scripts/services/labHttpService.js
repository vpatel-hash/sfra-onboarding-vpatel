'use strict';

var LocalServiceRegistry = require('dw/svc/LocalServiceRegistry');

/**
 * Initializes and returns the configured HTTP service
 * @returns {dw.svc.HTTPService} Configured HTTP service instance
 */
function getLabService() {
    return LocalServiceRegistry.createService('lab.http.service', {
        createRequest: function (svc, params) {
            svc.setRequestMethod('GET');
            svc.addHeader('Accept', 'application/json');

            if (params && params.endpointSuffix) {
                svc.setURL(svc.getURL() + params.endpointSuffix);
            }

            return null;
        },
        parseResponse: function (svc, httpClient) {
            var responseText = httpClient.getText();
            return responseText ? JSON.parse(responseText) : null;
        },
        mockCall: function () {
            return {
                statusCode: 200,
                statusMessage: 'OK',
                text: JSON.stringify({
                    id: 1,
                    userId: 101,
                    title: 'Mocked Service Response Title',
                    body: 'This payload was returned from mockCall in labHttpService.js.'
                })
            };
        },
        filterLogMessage: function (msg) {
            return msg;
        }
    });
}

module.exports = {
    getLabService: getLabService
};

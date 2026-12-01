'use strict';

var server = require('server');
var labHttpService = require('*/cartridge/scripts/services/labHttpService');

server.get('Show', function (req, res, next) {
    var service = labHttpService.getLabService();
    var callResult = service.call();

    var serviceData = null;
    var errorMessage = null;

    if (callResult.isOk()) {
        serviceData = callResult.getObject();
    } else {
        errorMessage = 'Service call failed (' + callResult.getStatus() + '): ' + callResult.getErrorMessage();
    }

    res.render('services/serviceLabResult', {
        status: callResult.getStatus(),
        serviceData: serviceData,
        errorMessage: errorMessage
    });

    next();
});

module.exports = server.exports();
